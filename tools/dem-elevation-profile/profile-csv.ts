import type { ProfileSample } from "./profile"

export function profileCsv(samples: readonly ProfileSample[]) {
  return (
    [
      "distance_m,elevation",
      ...samples.map(
        ({ distance, elevation }) => `${distance.toFixed(6)},${elevation ?? ""}`
      ),
    ].join("\r\n") + "\r\n"
  )
}
