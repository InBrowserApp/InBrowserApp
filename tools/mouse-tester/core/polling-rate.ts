type SampleEvent = {
  timeStamp: number
  getCoalescedEvents?: () => readonly { timeStamp: number }[]
}

function appendTimestamps(timestamps: number[], event: SampleEvent) {
  const samples = event.getCoalescedEvents?.()
  if (samples?.length) {
    for (const sample of samples) timestamps.push(sample.timeStamp)
  } else {
    timestamps.push(event.timeStamp)
  }
}

function rate(timestamps: readonly number[]) {
  let elapsed = 0
  let intervals = 0
  for (let index = 1; index < timestamps.length; index++) {
    const delta = timestamps[index]! - timestamps[index - 1]!
    // Count events with the same timestamp, since the browser may round the clock.
    if (delta >= 0 && delta <= 150) {
      elapsed += delta
      intervals++
    }
  }
  return elapsed >= 250 && intervals >= 5
    ? Math.round((intervals * 1000) / elapsed)
    : null
}

function estimatePollingRate(
  rawUpdates: readonly number[],
  moves: readonly number[]
) {
  const raw = rate(rawUpdates)
  if (raw !== null) return { source: "raw" as const, hz: raw }
  const fallback = rate(moves)
  return fallback === null ? null : { source: "moves" as const, hz: fallback }
}

export { appendTimestamps, estimatePollingRate }
