## Find coordinates from a bearing and distance

To project a waypoint from a geocaching clue or a field note, enter the starting latitude first, then the longitude. Use decimal degrees, for example `51.5074, -0.1278`. If you use decimal commas, separate the two numbers with a semicolon. Convert [degrees, minutes and seconds](../dms-coordinate-converter/) first if needed.

Enter the direction clockwise from true north. A bearing of 0° or 360° points north, 90° east, 180° south and 270° west. A magnetic compass reading needs a correction for local magnetic declination. Choose a distance unit and copy the destination or use it as the start of the next leg. Coordinates stay in your browser.

## How the endpoint is calculated

The calculation follows a geodesic on the WGS 84 ellipsoid. Starting at `0, 0` and heading east for 111319.49 m along the equator brings you to about `0, 1`. When crossing the 180° meridian, longitude switches between east and west.

The final bearing is the direction of travel on arrival. It can differ from the initial bearing because meridians converge. This calculation ignores roads, elevation and terrain. To find the shortest surface distance and initial bearing between two known points, use [distance between GPS coordinates](../latitude-longitude-distance-calculator/).
