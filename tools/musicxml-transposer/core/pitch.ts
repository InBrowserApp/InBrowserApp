const natural = [0, 2, 4, 5, 7, 9, 11]

function mod(value: number, modulus: number) {
  return ((value % modulus) + modulus) % modulus
}

export function transposeSignature(fifths: number, semitones: number) {
  if (semitones % 12 === 0) return fifths
  const closest = mod(fifths + 7 * semitones + 6, 12) - 6
  return closest === -6 && fifths >= 0 ? 6 : closest
}

type Pitch = { letter: number; alter: number; octave: number }

export function transposePitch(
  pitch: Pitch,
  semitones: number,
  fifths: number
): Pitch {
  const nextFifths = transposeSignature(fifths, semitones)
  const diatonicShift = (7 * semitones + fifths - nextFifths) / 12
  const pitchNumber =
    12 * pitch.octave + natural[pitch.letter]! + pitch.alter + semitones
  const letterNumber = 7 * pitch.octave + pitch.letter + diatonicShift
  const targetOctave = Math.floor(letterNumber / 7)
  const targetLetter = mod(letterNumber, 7)
  const alter = pitchNumber - (targetOctave * 12 + natural[targetLetter]!)
  if (Math.abs(alter) <= 2)
    return { letter: targetLetter, octave: targetOctave, alter }

  // Extremely chromatic source spelling may require a triple accidental.
  // Choose a simpler enharmonic so the exported accidental stays standard.
  const octave = Math.floor(pitchNumber / 12)
  const chromatic = mod(pitchNumber, 12)
  const exact = natural.indexOf(chromatic)
  if (exact >= 0) return { letter: exact, octave, alter: 0 }
  return nextFifths < 0
    ? { letter: natural.indexOf(chromatic + 1), octave, alter: -1 }
    : { letter: natural.indexOf(chromatic - 1), octave, alter: 1 }
}
