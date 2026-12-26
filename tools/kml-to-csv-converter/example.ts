export const exampleName = "waterfront.kml"
export const example = `<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:gx="http://www.google.com/kml/ext/2.2">
<Document><Folder><name>Waterfront</name>
<Placemark><name>Pier</name><Point><coordinates>-122.4,37.8,12</coordinates></Point></Placemark>
<Placemark><name>Bay walk</name><LineString><coordinates>
-122.401,37.799 -122.4,37.8 -122.398,37.801
</coordinates></LineString></Placemark>
<Placemark><name>Plaza</name><Polygon>
<outerBoundaryIs><LinearRing><coordinates>
-122.402,37.798 -122.401,37.798 -122.401,37.799 -122.402,37.799 -122.402,37.798
</coordinates></LinearRing></outerBoundaryIs>
</Polygon></Placemark>
<Placemark><name>Ferry</name><gx:Track>
<when>2026-05-02T10:30:00Z</when><when>2026-05-02T10:35:00Z</when>
<gx:coord>-122.4 37.8 0</gx:coord><gx:coord>-122.39 37.81 0</gx:coord>
</gx:Track></Placemark>
</Folder></Document></kml>`
