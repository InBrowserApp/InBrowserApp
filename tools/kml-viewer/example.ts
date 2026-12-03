export const example = `<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <Placemark>
      <name>San Francisco Ferry Building</name>
      <ExtendedData><Data name="Opened"><value>1898</value></Data></ExtendedData>
      <Point><coordinates>-122.3933,37.7955</coordinates></Point>
    </Placemark>
    <Placemark>
      <name>Embarcadero waterfront walk</name>
      <LineString><coordinates>-122.3933,37.7955 -122.3955,37.7982 -122.3983,37.8015 -122.4101,37.8087</coordinates></LineString>
    </Placemark>
    <Placemark>
      <name>Presidio</name>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>-122.4795,37.8077 -122.4481,37.8058 -122.4476,37.7907 -122.4773,37.7860 -122.4795,37.8077</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>
  </Document>
</kml>`
