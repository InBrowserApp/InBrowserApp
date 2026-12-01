## Shift GPX track times

Open a `.gpx` file and choose **Shift by an offset**. Enter a positive value to move the track later or a negative value to move it earlier. Choose seconds, minutes, hours, or days as the unit. This is useful for correcting a device clock or a known time zone offset.

## Set the first track timestamp

Choose **Set the first timestamp** when you know when the activity actually started. Enter the new UTC date and time for the first timed track point in file order. The same correction applies to every timed track point, so intervals between points and segments are preserved.

## Read the original and corrected times

The preview shows the first and last timed points in UTC. Input timestamps with a UTC offset are interpreted using that offset. Timestamps without a zone are interpreted as UTC. The downloaded GPX writes corrected timestamps in UTC and retains fractional-second timing.

## Download the corrected GPX

The download preserves coordinates, elevations, track structure and extension fields. The tool updates timestamps on recorded track points. Try the example to check both correction methods before opening your own file. Processing runs locally in your browser.
