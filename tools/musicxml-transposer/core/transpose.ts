import { transposePitch, transposeSignature } from "./pitch"

export class ScoreError extends Error {
  constructor(
    readonly code: "invalidScore" | "unsupportedNotation" | "pitchOutOfRange"
  ) {
    super(code)
  }
}

const letters = ["C", "D", "E", "F", "G", "A", "B"]
const accidentalNames = [
  "flat-flat",
  "flat",
  "natural",
  "sharp",
  "double-sharp",
]

type KeyState = {
  fifths: number
  staves: Map<string, number>
  divisions: number
}

const child = (element: Element, name: string) =>
  Array.from(element.children).find((candidate) => candidate.localName === name)
const children = (element: Element, name: string) =>
  Array.from(element.children).filter(
    (candidate) => candidate.localName === name
  )
const unsupportedElements = new Set(["frame", "fret", "key-step"])

function readNumber(element: Element) {
  const value = element.textContent.trim()
  const number = Number(value)
  if (!value || !Number.isFinite(number)) throw new ScoreError("invalidScore")
  return number
}

function renamePitch(
  step: Element,
  alterName: string,
  semitones: number,
  fifths: number,
  octave?: Element
) {
  const letter = letters.indexOf(step.textContent.trim())
  const originalOctave = octave ? readNumber(octave) : 4
  const parent = step.parentElement!
  const alterElement = child(parent, alterName)
  const alter = alterElement ? readNumber(alterElement) : 0
  if (
    letter < 0 ||
    originalOctave < 0 ||
    originalOctave > 9 ||
    !Number.isInteger(originalOctave)
  ) {
    throw new ScoreError("invalidScore")
  }
  if (!Number.isInteger(alter)) throw new ScoreError("unsupportedNotation")

  const pitch = transposePitch(
    { letter, alter, octave: originalOctave },
    semitones,
    fifths
  )
  if (octave && (pitch.octave < 0 || pitch.octave > 9)) {
    throw new ScoreError("pitchOutOfRange")
  }
  const newLetter = letters[pitch.letter]!
  if (
    step.getAttribute("text") &&
    (letter !== pitch.letter || alter !== pitch.alter)
  ) {
    step.removeAttribute("text")
    alterElement?.removeAttribute("print-object")
  }
  step.textContent = newLetter

  if (pitch.alter) {
    const written =
      alterElement ??
      step.ownerDocument.createElementNS(
        step.namespaceURI,
        step.prefix ? `${step.prefix}:${alterName}` : alterName
      )
    written.textContent = String(pitch.alter)
    if (!alterElement) step.after(written)
  } else {
    alterElement?.remove()
  }
  if (octave) octave.textContent = String(pitch.octave)
  return pitch.alter
}

function transposeNote(note: Element, semitones: number, fifths: number) {
  const pitch = child(note, "pitch")
  if (!pitch) return
  const letter = child(pitch, "step")
  const octave = child(pitch, "octave")
  if (!letter || !octave) throw new ScoreError("invalidScore")

  const alter = renamePitch(letter, "alter", semitones, fifths, octave)
  const accidental = child(note, "accidental")
  if (accidental && accidental.textContent !== accidentalNames[alter + 2]) {
    accidental.textContent = accidentalNames[alter + 2]!
    accidental.removeAttribute("smufl")
  }
}

function transposeHarmony(harmony: Element, semitones: number, fifths: number) {
  if (child(harmony, "kind")?.textContent.trim() === "none") return
  for (const field of harmony.querySelectorAll("*")) {
    const name = field.localName
    if (name === "root-step" || name === "bass-step") {
      renamePitch(field, name.replace("-step", "-alter"), semitones, fifths)
    } else if (name === "numeral-fifths") {
      field.textContent = String(
        transposeSignature(readNumber(field), semitones)
      )
    }
  }
}

function transposeKeys(
  attributes: Element,
  semitones: number,
  state: KeyState
) {
  for (const key of children(attributes, "key")) {
    const fifths = child(key, "fifths")
    if (!fifths) throw new ScoreError("unsupportedNotation")
    const before = readNumber(fifths)
    if (!Number.isSafeInteger(before)) throw new ScoreError("invalidScore")
    const staff = key.getAttribute("number")
    if (staff) {
      state.staves.set(staff, before)
    } else {
      state.fifths = before
      state.staves.clear()
    }
    fifths.textContent = String(transposeSignature(before, semitones))

    const cancel = child(key, "cancel")
    if (cancel)
      cancel.textContent = String(
        transposeSignature(readNumber(cancel), semitones)
      )
  }
}

function transposeMeasure(
  measure: Element,
  semitones: number,
  state: KeyState
) {
  const events: { element: Element; beat: number }[] = []
  let beat = 0
  let lastNote = 0
  for (const element of Array.from(measure.children)) {
    const name = element.localName
    if (name === "attributes") {
      const divisions = child(element, "divisions")
      if (divisions) {
        state.divisions = readNumber(divisions)
        if (state.divisions <= 0) throw new ScoreError("invalidScore")
      }
      events.push({ element, beat })
    } else if (name === "harmony") {
      const offset = child(element, "offset")
      events.push({
        element,
        beat: beat + (offset ? readNumber(offset) / state.divisions : 0),
      })
    } else if (name === "note" && child(element, "chord")) {
      events.push({ element, beat: lastNote })
    } else if (name === "note" || name === "backup" || name === "forward") {
      if (name === "note") {
        events.push({ element, beat })
        lastNote = beat
      }
      const duration = child(element, "duration")
      if (duration)
        beat +=
          (readNumber(duration) / state.divisions) *
          (name === "backup" ? -1 : 1)
    }
  }

  // Backups move the next voice earlier in the measure. Use musical time for
  // key changes so the same position reads the same key in each voice.
  events.sort(
    (a, b) =>
      a.beat - b.beat ||
      Number(b.element.localName === "attributes") -
        Number(a.element.localName === "attributes")
  )
  for (const { element } of events) {
    const name = element.localName
    if (name === "attributes") {
      transposeKeys(element, semitones, state)
      continue
    }
    const staff = child(element, "staff")?.textContent.trim() || "1"
    const fifths = state.staves.get(staff) ?? state.fifths
    if (name === "note") transposeNote(element, semitones, fifths)
    else transposeHarmony(element, semitones, fifths)
  }
}

function partsOf(score: Element) {
  if (score.localName === "score-partwise") {
    return children(score, "part").map((part) => children(part, "measure"))
  }
  const parts = new Map<string, Element[]>()
  for (const part of children(score, "measure").flatMap((measure) =>
    children(measure, "part")
  )) {
    const id = part.getAttribute("id")
    if (!id) throw new ScoreError("invalidScore")
    const measures = parts.get(id) ?? []
    measures.push(part)
    parts.set(id, measures)
  }
  return [...parts.values()]
}

export function transposeMusicXml(source: string, semitones: number) {
  const parsed = new DOMParser().parseFromString(source, "application/xml")
  const score = parsed.documentElement
  if (
    parsed.querySelector("parsererror") ||
    !["score-partwise", "score-timewise"].includes(score.localName)
  )
    throw new ScoreError("invalidScore")

  const parts = partsOf(score)
  if (!parts.some((part) => part.length)) throw new ScoreError("invalidScore")

  if (semitones !== 0) {
    if (
      Array.from(score.querySelectorAll("*")).some(
        (element) =>
          unsupportedElements.has(element.localName) ||
          (element.localName === "staff-type" &&
            element.textContent.trim() === "tablature")
      )
    )
      throw new ScoreError("unsupportedNotation")
    for (const measures of parts) {
      const state: KeyState = { fifths: 0, staves: new Map(), divisions: 1 }
      for (const measure of measures)
        transposeMeasure(measure, semitones, state)
    }
  }

  const serialized = new XMLSerializer().serializeToString(parsed)
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    serialized.replace(/^<\?xml\s+[^?]*\?>\s*/, "")
  )
}
