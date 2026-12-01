import type { PerformanceEvent, Sound, Take } from "./performance"

type Key = { note: number; velocity: number }
type Pedal = "midi" | "button"
type Capture = {
  start: number
  sound: Sound
  bpm: number
  events: PerformanceEvent[]
}

export class PianoSession {
  private keys = new Map<string, Key>()
  private pedals = new Set<Pedal>()
  private capture?: Capture

  constructor(
    private emit: (event: PerformanceEvent) => void,
    private now = () => performance.now() / 1000
  ) {}

  get activeNotes() {
    return new Set([...this.keys.values()].map((key) => key.note))
  }

  private dispatch(
    event:
      | Omit<Extract<PerformanceEvent, { type: "key" }>, "time">
      | Omit<Extract<PerformanceEvent, { type: "pedal" }>, "time">
  ) {
    const time = this.capture ? this.now() - this.capture.start : 0
    const timed = { ...event, time }
    this.capture?.events.push(timed)
    this.emit(timed)
  }

  press(id: string, note: number, velocity: number) {
    if (this.keys.has(id)) return
    const alreadyHeld = this.activeNotes.has(note)
    this.keys.set(id, { note, velocity })
    if (!alreadyHeld) this.dispatch({ type: "key", note, velocity })
  }

  release(id: string) {
    const key = this.keys.get(id)
    if (!key) return false
    this.keys.delete(id)
    if (!this.activeNotes.has(key.note))
      this.dispatch({ type: "key", note: key.note, velocity: 0 })
    return true
  }

  releaseSource(prefix: string) {
    for (const id of this.keys.keys()) {
      if (id.startsWith(prefix)) this.release(id)
    }
  }

  sustain(source: Pedal, down: boolean) {
    const before = this.pedals.size > 0
    if (down) this.pedals.add(source)
    else this.pedals.delete(source)
    const current = this.pedals.size > 0
    if (before !== current) this.dispatch({ type: "pedal", down: current })
  }

  start(sound: Sound, bpm: number) {
    const events: PerformanceEvent[] = []
    const notes = new Map([...this.keys.values()].map((key) => [key.note, key]))
    if (this.pedals.size) events.push({ type: "pedal", time: 0, down: true })
    for (const key of notes.values())
      events.push({ type: "key", time: 0, ...key })
    this.capture = { start: this.now(), bpm, sound, events }
  }

  stop(): Take | undefined {
    const capture = this.capture
    this.capture = undefined
    if (
      !capture?.events.some(
        (event) => event.type === "key" && event.velocity > 0
      )
    )
      return
    const { start, sound, bpm, events } = capture
    const duration = this.now() - start
    for (const note of this.activeNotes) {
      events.push({ type: "key", note, time: duration, velocity: 0 })
    }
    if (this.pedals.size)
      events.push({ type: "pedal", time: duration, down: false })
    return { sound, bpm, duration, events }
  }
}
