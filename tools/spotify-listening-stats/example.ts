function play(
  endTime: string,
  artistName: string,
  trackName: string,
  minutes: number
) {
  return { endTime, artistName, trackName, msPlayed: minutes * 60000 }
}
export const example = JSON.stringify([
  play("2024-09-04 13:20", "Night Orchard", "First Light", 3),
  play("2024-09-04 13:25", "Night Orchard", "Quiet Steps", 4),
  play("2024-11-20 07:00", "Juniper Parade", "Train Window", 3),
  play("2025-01-20 07:00", "Juniper Parade", "Train Window", 3),
  play("2025-01-20 07:12", "Low Lanterns", "Paper Moons", 5),
  play("2025-03-04 08:00", "Night Orchard", "Quiet Steps", 2),
  play("2025-04-02 01:00", "Low Lanterns", "Paper Moons", 3),
  play("2025-04-02 01:04", "Juniper Parade", "Train Window", 3),
])
