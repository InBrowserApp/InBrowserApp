import type { PerformanceEvent, Sound, Take } from "./core/performance"

const samples = {
  grand: new URL("./assets/grand.mp3", import.meta.url).href,
  electric: new URL("./assets/electric.mp3", import.meta.url).href,
}
const sampleLength = 3
const banks = new Map<Sound, AudioBuffer | Promise<AudioBuffer>>()

export function loadSound(sound: Sound) {
  const bank = banks.get(sound)
  if (bank) return Promise.resolve(bank)

  const pending = (async () => {
    const response = await fetch(samples[sound])
    if (!response.ok) throw new Error("Piano sample download failed")
    const decoder = new OfflineAudioContext(1, 1, 32_000)
    const buffer = await decoder.decodeAudioData(await response.arrayBuffer())
    banks.set(sound, buffer)
    return buffer
  })().catch((error: unknown) => {
    banks.delete(sound)
    throw error
  })
  banks.set(sound, pending)
  return pending
}

type Release = (time: number, immediate?: boolean) => void

function playSample(
  output: AudioNode,
  bank: AudioBuffer,
  note: number,
  velocity: number,
  start: number,
  onEnd: () => void
): Release {
  const context = output.context
  const index = Math.max(0, Math.min(13, Math.round((note - 24) / 6)))
  const root = 24 + index * 6
  const source = context.createBufferSource()
  const envelope = context.createGain()
  source.buffer = bank
  source.playbackRate.value = 2 ** ((note - root) / 12)
  envelope.gain.setValueAtTime(0, start)
  envelope.gain.linearRampToValueAtTime((velocity / 127) * 0.5, start + 0.004)
  source.connect(envelope).connect(output)
  source.onended = () => {
    source.disconnect()
    envelope.disconnect()
    onEnd()
  }
  source.start(start, index * sampleLength, sampleLength)

  return (time, immediate) => {
    if (immediate) {
      source.stop(time)
      return
    }
    const end = Math.max(time, start + 0.006)
    envelope.gain.setTargetAtTime(0, end, 0.07)
    source.stop(end + 0.3)
  }
}

function voices(
  startVoice: (note: number, velocity: number, time: number) => Release
) {
  const held = new Map<number, Release>()
  const sustained = new Set<Release>()
  let pedal = false

  return {
    event(event: PerformanceEvent, time: number) {
      if (event.type === "pedal") {
        pedal = event.down
        if (!pedal) {
          for (const release of sustained) release(time)
          sustained.clear()
        }
        return
      }
      if (event.velocity) {
        held.set(event.note, startVoice(event.note, event.velocity, time))
      } else {
        const release = held.get(event.note)
        if (!release) return
        held.delete(event.note)
        if (pedal) sustained.add(release)
        else release(time)
      }
    },
    clear(time: number) {
      for (const release of held.values()) release(time, true)
      for (const release of sustained) release(time, true)
      held.clear()
      sustained.clear()
      pedal = false
    },
  }
}

export function openPianoAudio(
  onSoundStatus: (state: "loadingSound" | "soundError" | undefined) => void
) {
  const context = new AudioContext()
  const output = context.createDynamicsCompressor()
  output.threshold.value = -8
  output.knee.value = 6
  output.ratio.value = 12
  output.attack.value = 0.001
  output.release.value = 0.12
  output.connect(context.destination)

  let sound: Sound = "grand"
  let lastNoteRequest = 0
  let generation = 0

  function resume() {
    return context.state === "running" ? Promise.resolve() : context.resume()
  }

  const live = voices((note, velocity) => {
    const request = ++lastNoteRequest
    const bank = banks.get(sound)
    if (bank && !(bank instanceof Promise) && context.state === "running") {
      onSoundStatus(undefined)
      return playSample(
        output,
        bank,
        note,
        velocity,
        context.currentTime,
        () => {}
      )
    }
    let release: Release | undefined
    let released = false
    let cancelled = false
    const started = generation
    onSoundStatus("loadingSound")
    void Promise.all([resume(), loadSound(sound)])
      .then(([, bank]) => {
        if (request === lastNoteRequest) onSoundStatus(undefined)
        if (
          cancelled ||
          started !== generation ||
          (released && request !== lastNoteRequest) ||
          context.state === "closed"
        )
          return
        const time = context.currentTime
        release = playSample(output, bank, note, velocity, time, () => {})
        if (released) release(time + 0.06)
      })
      .catch(() => {
        if (request === lastNoteRequest) onSoundStatus("soundError")
      })
    return (time, immediate) => {
      released = true
      cancelled = !!immediate
      release?.(time, immediate)
    }
  })

  return {
    context,
    resume,
    setSound(next: Sound) {
      sound = next
    },
    playLive(event: PerformanceEvent) {
      live.event(event, context.currentTime)
    },
    async loadTake(take: Take) {
      const [, bank] = await Promise.all([resume(), loadSound(take.sound)])
      return () => {
        const playing = new Set<Release>()
        const start = context.currentTime + 0.025
        const player = voices((note, velocity, time) => {
          const release = playSample(output, bank, note, velocity, time, () =>
            playing.delete(release)
          )
          playing.add(release)
          return release
        })
        for (const event of take.events) player.event(event, start + event.time)
        return () => {
          for (const release of playing) release(context.currentTime, true)
          playing.clear()
        }
      }
    },
    click(time: number, accent: boolean) {
      const oscillator = context.createOscillator()
      const envelope = context.createGain()
      oscillator.frequency.value = accent ? 1420 : 960
      envelope.gain.setValueAtTime(0.12, time)
      envelope.gain.exponentialRampToValueAtTime(0.001, time + 0.04)
      oscillator.connect(envelope).connect(output)
      oscillator.onended = () => {
        oscillator.disconnect()
        envelope.disconnect()
      }
      oscillator.start(time)
      oscillator.stop(time + 0.05)
      return () => oscillator.stop(context.currentTime)
    },
    releaseAll() {
      generation++
      live.clear(context.currentTime)
    },
    close() {
      lastNoteRequest++
      void context.close().catch(() => {})
    },
  }
}
