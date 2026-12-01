import { useCallback, useEffect, useRef, useState } from "react"
import { loadSound, openPianoAudio } from "./audio"
import { letterOffset } from "./core/keyboard"
import { readMidiKey, type Sound, type Take } from "./core/performance"
import { PianoSession } from "./core/session"

type Playing = { cancel?: () => void; timer?: number }
const keyVelocity = 86

function startMetronome(audio: ReturnType<typeof openPianoAudio>, bpm: number) {
  let next = audio.context.currentTime + 0.008
  let beat = 0
  let pending: { time: number; cancel: () => void }[] = []
  const schedule = () => {
    const now = audio.context.currentTime
    pending = pending.filter((click) => click.time > now)
    if (next < now) {
      const skipped = Math.ceil(((now - next) * bpm) / 60)
      next += (60 * skipped) / bpm
      beat += skipped
    }
    while (next < now + 0.1) {
      pending.push({ time: next, cancel: audio.click(next, beat % 4 === 0) })
      beat++
      next += 60 / bpm
    }
  }
  schedule()
  const timer = window.setInterval(schedule, 25)
  return () => {
    window.clearInterval(timer)
    for (const click of pending) click.cancel()
  }
}

export function usePiano(octave: number, sound: Sound) {
  const [active, setActive] = useState<ReadonlySet<number>>(() => new Set())
  const [sustain, setSustain] = useState(false)
  const [audioStatus, setAudioStatus] = useState<
    "loadingSound" | "soundError"
  >()
  const [recording, setRecording] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [emptyTake, setEmptyTake] = useState(false)
  const [take, setTake] = useState<Take>()
  const audio = useRef<ReturnType<typeof openPianoAudio> | null>(null)
  const soundRef = useRef(sound)
  const playback = useRef<Playing | null>(null)
  const metronome = useRef<(() => void) | null>(null)

  const [session] = useState(
    () =>
      new PianoSession((event) => {
        audio.current?.playLive(event)
      })
  )

  const getAudio = useCallback(() => {
    try {
      if (!audio.current) {
        audio.current = openPianoAudio(setAudioStatus)
        audio.current.setSound(soundRef.current)
      }
      return audio.current
    } catch {
      setAudioStatus("soundError")
      return null
    }
  }, [])

  function prepareAudio() {
    const player = getAudio()
    void player?.resume().catch(() => setAudioStatus("soundError"))
    return player
  }

  useEffect(() => {
    soundRef.current = sound
    audio.current?.setSound(sound)
    void loadSound(sound).catch(() => {})
  }, [sound])

  const press = useCallback(
    (id: string, note: number, velocity = keyVelocity) => {
      getAudio()
      session.press(id, note, velocity)
      setActive(session.activeNotes)
    },
    [getAudio, session]
  )

  const release = useCallback(
    (id: string) => {
      if (session.release(id)) setActive(session.activeNotes)
    },
    [session]
  )

  const stopPlayback = useCallback(() => {
    const run = playback.current
    if (run) {
      playback.current = null
      window.clearTimeout(run.timer)
      run.cancel?.()
    }
    setPlaying(false)
  }, [])

  useEffect(() => {
    function down(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
      if (
        event.target instanceof Element &&
        event.target.closest("input, select, textarea, [contenteditable=true]")
      )
        return
      const offset = letterOffset(event.key)
      if (offset < 0) return
      event.preventDefault()
      press(
        `typing:${event.code || event.key.toUpperCase()}`,
        (octave + 1) * 12 + offset
      )
    }
    function up(event: KeyboardEvent) {
      release(`typing:${event.code || event.key.toUpperCase()}`)
    }
    function blur() {
      session.releaseSource("")
      session.sustain("midi", false)
      session.sustain("button", false)
      audio.current?.releaseAll()
      setSustain(false)
      setActive(session.activeNotes)
    }
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    window.addEventListener("blur", blur)
    return () => {
      window.removeEventListener("keydown", down)
      window.removeEventListener("keyup", up)
      window.removeEventListener("blur", blur)
    }
  }, [octave, press, release, session])

  useEffect(
    () => () => {
      const run = playback.current
      playback.current = null
      window.clearTimeout(run?.timer)
      run?.cancel?.()
      metronome.current?.()
      audio.current?.close()
      audio.current = null
    },
    []
  )

  const receiveMidi = useCallback(
    (data: Uint8Array) => {
      const event = readMidiKey(data)
      if (!event) return
      if (event.type === "pedal") session.sustain("midi", event.down)
      else if (event.type === "allNotesOff") {
        session.releaseSource(event.prefix)
        setActive(session.activeNotes)
      } else if (event.velocity) press(event.id, event.note, event.velocity)
      else release(event.id)
    },
    [press, release, session]
  )

  const resetMidi = useCallback(() => {
    session.releaseSource("midi:")
    session.sustain("midi", false)
    setActive(session.activeNotes)
  }, [session])

  function toggleSustain() {
    session.sustain("button", !sustain)
    setSustain(!sustain)
  }

  function startRecording(bpm: number, click: boolean) {
    stopPlayback()
    if (click) {
      const player = prepareAudio()
      if (player) metronome.current = startMetronome(player, bpm)
    }
    session.start(sound, bpm)
    setEmptyTake(false)
    setRecording(true)
  }

  function stopRecording() {
    metronome.current?.()
    metronome.current = null
    const next = session.stop()
    if (next) setTake(next)
    setEmptyTake(!next)
    setRecording(false)
  }

  async function playTake() {
    if (!take || playback.current) return
    const player = getAudio()
    if (!player) return
    const run: Playing = {}
    playback.current = run
    setPlaying(true)
    try {
      const play = await player.loadTake(take)
      if (playback.current !== run) return
      run.cancel = play()
      run.timer = window.setTimeout(stopPlayback, (take.duration + 0.34) * 1000)
      setAudioStatus(undefined)
    } catch {
      if (playback.current !== run) return
      setAudioStatus("soundError")
      stopPlayback()
    }
  }

  return {
    active,
    press,
    release,
    audioStatus,
    prepareAudio,
    sustain,
    toggleSustain,
    receiveMidi,
    resetMidi,
    recording,
    startRecording,
    stopRecording,
    emptyTake,
    take,
    playing,
    playTake,
    stopPlayback,
  }
}
