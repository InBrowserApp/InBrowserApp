## Find your Maidenhead grid square

Enter latitude first and longitude second in decimal degrees. For example, `41.7148, -72.727` gives `FN31pr` at six characters. For decimal commas, use a semicolon between coordinates, as in `41,7148; -72,727`. Convert degrees, minutes and seconds with the [latitude and longitude converter](../dms-coordinate-converter/).

Amateur radio operators use Maidenhead locators, also called QTH locators, to exchange approximate locations in contacts and contest logs. A locator describes an area. Entering `fn31PR` returns the center of that area, about `41.7291667, -72.7083333`. The original station coordinates cannot be recovered from the code.

## How precise is a locator?

Each pair encodes longitude first and latitude second. More pairs narrow the area and reveal a more precise location. Choose the precision requested by the other operator or the contest rules.

- `FN` is a field spanning 20° of longitude and 10° of latitude.
- `FN31` is a grid square spanning 2° by 1°.
- `FN31pr` is a subsquare spanning 5 by 2.5 arcminutes.
- `FN31pr21` is an extended square spanning 30 by 15 arcseconds.

The width in kilometers decreases toward the poles. A point on an internal boundary goes into the cell to the north or east. The outer limits +90° and +180° use the last row and column.

## Distance and bearing between grids

Enter a second locator to estimate the shortest surface distance on the WGS 84 ellipsoid. The initial bearing runs clockwise from true north, starting at the first grid center. Both endpoints use grid centers even if you entered coordinates. Changing the locator length can therefore change the estimate.

This distance does not model radio propagation. For known station positions, use the [distance between GPS coordinates](../latitude-longitude-distance-calculator/) instead. All calculations run locally without requesting your location.
