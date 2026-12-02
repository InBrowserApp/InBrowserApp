import { kmlMime } from "./convert"

export function kmlExample() {
  return new File(
    [
      `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Harbor walk</name>
    <Placemark>
      <name>Ferry Building</name>
      <Point><coordinates>-122.3933,37.7955,0</coordinates></Point>
    </Placemark>
    <Placemark>
      <name>Embarcadero waterfront</name>
      <LineString><coordinates>-122.3933,37.7955,0 -122.3960,37.7987,0 -122.4005,37.8028,0</coordinates></LineString>
    </Placemark>
  </Document>
</kml>
`,
    ],
    "harbor-walk.kml",
    { type: kmlMime }
  )
}
