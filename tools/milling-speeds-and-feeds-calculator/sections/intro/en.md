## How to calculate milling speeds and feeds

Start with the tool maker’s cutting speed and feed per tooth for your material and cut. Enter the effective cutting diameter and the number of teeth that cut per revolution. For a standard four-flute end mill, enter 4. Switching units converts your entries, so you can use an inch-based chart on a metric CNC router.

### From surface speed to spindle RPM

One revolution moves the cutting edge through a distance of `π × diameter`. For a diameter in millimeters and cutting speed in m/min, use `RPM = 1000 × cutting speed / (π × diameter)`. For inches and surface feet per minute (SFM), replace 1000 with 12.

Feed per tooth (often called chip load on tooling charts) is the distance the cutter advances between successive teeth. Multiply it by the effective tooth count to get feed per revolution, then by spindle RPM to get table feed in mm/min or inches per minute (IPM).

### What if the machine cannot reach the target?

A 10 mm cutter at 120 m/min gives about 3819.72 RPM. Rounding down to 3819 RPM with four teeth and 0.05 mm per tooth gives `3819 × 4 × 0.05 = 763.8 mm/min`.

If the feed is limited to 600 mm/min, the spindle must slow to `600 / (4 × 0.05) = 3000 RPM` to keep the same feed per tooth. The actual cutting speed drops to about 94.25 m/min. If the spindle also has a lower maximum, that limit takes priority.

Check that the resulting RPM is above the spindle minimum and that the lower cutting speed suits the tool and workpiece. Radial engagement, chip thinning, tool stickout and machine rigidity affect the appropriate feed per tooth. The calculator does not compensate for these factors.

For circular hole patterns, use the [Bolt Circle Calculator](/tools/bolt-circle-calculator/) to get the center coordinates. You can also [measure a CAD drawing](/tools/cad-measurement/) before setting up the job.
