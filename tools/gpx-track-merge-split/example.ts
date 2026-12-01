const header =
  '<gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="InBrowser.App">'

export const examples = [
  {
    name: "morning-walk.gpx",
    text: `${header}
<trk><name>Morning walk</name>
<trkseg>
<trkpt lat="38.711" lon="-9.347"/><trkpt lat="38.719" lon="-9.327"/>
<trkpt lat="38.712" lon="-9.305"/><trkpt lat="38.705" lon="-9.286"/>
</trkseg>
<trkseg>
<trkpt lat="38.697" lon="-9.265"/><trkpt lat="38.700" lon="-9.241"/><trkpt lat="38.704" lon="-9.216"/>
</trkseg>
</trk></gpx>`,
  },
  {
    name: "afternoon-walk.gpx",
    text: `${header}
<trk><name>Afternoon walk</name>
<trkseg>
<trkpt lat="38.699" lon="-9.197"/><trkpt lat="38.704" lon="-9.171"/>
<trkpt lat="38.708" lon="-9.152"/><trkpt lat="38.717" lon="-9.136"/>
</trkseg>
</trk></gpx>`,
  },
]
