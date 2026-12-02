import { beats, hasHit } from "./core/rhythm"

function click(
  audio: AudioContext,
  time: number,
  frequency: number,
  type: OscillatorType,
  duration: number
) {
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  oscillator.frequency.value = frequency
  oscillator.type = type
  gain.gain.setValueAtTime(0, time)
  gain.gain.linearRampToValueAtTime(0.2, time + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration)
  oscillator.connect(gain).connect(audio.destination)
  oscillator.start(time)
  oscillator.stop(time + duration)
}

export function queueRhythm(
  audio: AudioContext,
  rhythm: number,
  bpm: number,
  done: () => void
) {
  const start = audio.currentTime + 0.045
  const beatSeconds = 60 / bpm

  for (const beat of beats) {
    click(
      audio,
      start + beat * beatSeconds,
      beat === 0 ? 990 : 660,
      "sine",
      0.05
    )
  }

  const barStart = start + beats.length * beatSeconds
  for (let position = 0; position < beats.length * 2; position++) {
    if (hasHit(rhythm, position)) {
      click(
        audio,
        barStart + (position * beatSeconds) / 2,
        340,
        "triangle",
        0.09
      )
    }
  }

  // Finish on the audio clock, including any silence at the end of the bar.
  const marker = audio.createConstantSource()
  marker.offset.value = 0
  marker.onended = done
  marker.connect(audio.destination)
  marker.start(barStart)
  marker.stop(barStart + beats.length * beatSeconds)
}
