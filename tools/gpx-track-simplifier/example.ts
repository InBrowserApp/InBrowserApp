// A synthetic winding path that closes at its starting point.
const points = Array.from({ length: 241 }, (_, i) => {
  const angle = (i * Math.PI) / 120
  const lat = (
    47.62 +
    0.012 * Math.sin(angle) +
    0.002 * Math.sin(7 * angle)
  ).toFixed(6)
  const lon = (
    -122.33 +
    0.023 * Math.cos(angle) +
    0.002 * Math.sin(5 * angle)
  ).toFixed(6)
  const time = new Date(Date.UTC(2026, 0, 1, 10, 0, i * 10)).toISOString()
  return `<trkpt lat="${lat}" lon="${lon}"><time>${time}</time></trkpt>`
})
export const example = `<gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="InBrowser.App"><trk><trkseg>${points.join("")}</trkseg></trk></gpx>`
