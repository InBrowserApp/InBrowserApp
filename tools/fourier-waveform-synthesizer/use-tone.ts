import { useEffect, useRef, useState } from "react"
import type { createWave } from "./core/wave"

type Wave = ReturnType<typeof createWave>
type Tone = { audio: AudioContext; oscillator: OscillatorNode }

function applyWave({ audio, oscillator }: Tone, wave: Wave) {
  oscillator.setPeriodicWave(
    audio.createPeriodicWave(wave.real, wave.imaginary, {
      disableNormalization: true,
    })
  )
}

function closeTone(current: { current: Tone | null }) {
  const tone = current.current
  current.current = null
  void tone?.audio.close()
}

export function useTone(wave: Wave, frequency: number) {
  const active = useRef<Tone | null>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => () => closeTone(active), [])

  useEffect(() => {
    if (active.current) applyWave(active.current, wave)
  }, [wave])

  useEffect(() => {
    const tone = active.current
    if (tone) {
      tone.oscillator.frequency.setTargetAtTime(
        frequency,
        tone.audio.currentTime,
        0.01
      )
    }
  }, [frequency])

  async function toggle() {
    if (active.current) {
      closeTone(active)
      setPlaying(false)
      return
    }

    setError(false)
    let audio: AudioContext | undefined
    let tone: Tone | undefined
    try {
      audio = new AudioContext({ sampleRate: 44_100 })
      const oscillator = audio.createOscillator()
      tone = { audio, oscillator }
      active.current = tone
      const level = audio.createGain()
      oscillator.frequency.value = frequency
      applyWave(tone, wave)
      level.gain.setValueAtTime(0, audio.currentTime)
      level.gain.linearRampToValueAtTime(0.14, audio.currentTime + 0.025)
      oscillator.connect(level).connect(audio.destination)
      oscillator.start()
      setPlaying(true)
      await audio.resume()
    } catch {
      if (tone && active.current !== tone) return
      if (tone) closeTone(active)
      else void audio?.close()
      setPlaying(false)
      setError(true)
    }
  }

  return { playing, error, toggle }
}
