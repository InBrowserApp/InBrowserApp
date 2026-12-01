// A synthetic loop with dense enough points to demonstrate distance trimming.
const points = Array.from({ length: 61 }, (_, index) => {
  const angle = (index / 64) * Math.PI * 2
  const lat = (37.803 + 0.01 * Math.sin(angle)).toFixed(6)
  const lon = (-122.439 + 0.014 * Math.cos(angle)).toFixed(6)
  const time = new Date(Date.UTC(2026, 0, 1, 10, index)).toISOString()
  return `<trkpt lat="${lat}" lon="${lon}"><ele>${Math.round(24 + 8 * Math.sin(angle * 3))}</ele><time>${time}</time></trkpt>`
})

export const example = `<?xml version="1.0"?><gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="InBrowser.App"><trk><trkseg>${points.join("")}</trkseg></trk></gpx>`
