## How to find the module of a spur gear

Count the teeth on gear 1 and select **Outside diameter** in mm or inches. Measure across opposite tooth tips with calipers. With an odd tooth count there is no directly opposite tip, so a reading across the teeth can be low. Worn tips also reduce the reading. Compare the estimate with catalog sizes and confirm the pressure angle before ordering a replacement.

For a standard gear with z teeth and outside diameter D in millimeters, the module is `m = D / (z + 2)`. A 20-tooth gear measuring 44 mm across the tips has a module of **2 mm**. If you already know the module or diametral pitch, enter it directly. Diametral pitch counts teeth per inch of pitch diameter, so `DP = 25.4 / m`.

## Pitch diameter and shaft spacing

The pitch circles of two standard gears touch at the nominal center distance. The pitch diameter is `d = m × z`. With module 2 and 20 and 40 teeth, the pitch diameters are 40 and 80 mm. Place the shaft centers **60 mm** apart, half the sum of the pitch diameters. Leave gear 2 blank to size a single gear. Use the [gear ratio calculator](../gear-ratio-calculator/) to check output speed and rotation direction.

Circular pitch is the distance along the pitch circle between corresponding points on adjacent teeth, `π × m`. The involute starts on a base circle of diameter `d × cos(20°)`. For a full-depth tooth with a dedendum of 1.25 modules, the root diameter is `d − 2.5 × m`.

## Will the gears mesh?

Both gears need the same module and pressure angle. These nominal dimensions assume external spur gears with no profile shift. A cutter can undercut teeth on small gears, weakening the root. Check interference, backlash and strength separately. Helical gears and profile-shifted gears require different calculations.
