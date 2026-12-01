const date = "2024-05-15T09:"
const route = [
  [37.806, -122.45, 5],
  [37.809, -122.445, 8],
  [37.81, -122.439, 10],
  [37.807, -122.434, 16],
  [37.803, -122.435, 14],
  [37.801, -122.439, 12],
  [37.802, -122.446, 6],
  [37.806, -122.45, 5],
]

function lap(
  start: number,
  end: number,
  seconds: number,
  meters: number,
  bpm: number
) {
  const points = route.slice(start, end).map(([lat, lon, elevation], index) => {
    const minute = String((start + index) * 2).padStart(2, "0")
    return `<Trackpoint><Time>${date}${minute}:00Z</Time><Position><LatitudeDegrees>${lat}</LatitudeDegrees><LongitudeDegrees>${lon}</LongitudeDegrees></Position><AltitudeMeters>${elevation}</AltitudeMeters></Trackpoint>`
  })
  return `<Lap StartTime="${date}${String(start * 2).padStart(2, "0")}:00Z">
    <TotalTimeSeconds>${seconds}</TotalTimeSeconds><DistanceMeters>${meters}</DistanceMeters><Calories>0</Calories>
    <AverageHeartRateBpm><Value>${bpm}</Value></AverageHeartRateBpm>
    <Intensity>Active</Intensity><TriggerMethod>Manual</TriggerMethod>
    <Track>${points.join("")}</Track>
  </Lap>`
}

export const example = `<?xml version="1.0" encoding="UTF-8"?>
<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2">
  <Activities><Activity Sport="Biking"><Id>${date}00:00Z</Id>
    ${lap(0, 5, 480, 2400, 128)}
    ${lap(4, 8, 360, 1800, 142)}
  </Activity></Activities>
</TrainingCenterDatabase>`
