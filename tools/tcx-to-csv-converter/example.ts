const points = Array.from(
  { length: 10 },
  (_, i) => `<Trackpoint>
  <Time>2025-04-12T08:10:0${i}Z</Time>
  <Position><LatitudeDegrees>48.86</LatitudeDegrees><LongitudeDegrees>${(2.33 + i / 10000).toFixed(4)}</LongitudeDegrees></Position>
  <DistanceMeters>${(i * 73) / 10}</DistanceMeters>
  <HeartRateBpm><Value>${130 + i}</Value></HeartRateBpm>
  <Cadence>${i === 6 ? 0 : 82 + i}</Cadence>
  <Extensions><ax:TPX><ax:Speed>7.3</ax:Speed><ax:Watts>${i === 6 ? 0 : 180 + i * 2}</ax:Watts></ax:TPX></Extensions>
</Trackpoint>`
).join("")
export const example = `<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2"
 xmlns:ax="http://www.garmin.com/xmlschemas/ActivityExtension/v2">
 <Activities><Activity Sport="Biking"><Id>2025-04-12T08:10:00Z</Id>
 <Lap StartTime="2025-04-12T08:10:00Z">
 <TotalTimeSeconds>9</TotalTimeSeconds><DistanceMeters>65.7</DistanceMeters>
 <Calories>2</Calories><Intensity>Active</Intensity><TriggerMethod>Manual</TriggerMethod>
 <Track>${points}</Track>
 </Lap></Activity></Activities></TrainingCenterDatabase>`
