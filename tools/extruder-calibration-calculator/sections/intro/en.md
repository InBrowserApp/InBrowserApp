## How to measure filament feed

After changing a drive gear or extruder, check how far the printer pulls filament when you request a known length. Read the current E-steps per mm in Marlin or `rotation_distance` in the Klipper extruder configuration. Keep the gear ratio and microstep settings unchanged during the test.

Follow your printer's procedure for feeding filament slowly. Mark the filament far enough from the extruder inlet that the mark stays visible. Measure from the inlet to the mark before and after feeding. If you already know how much filament moved, select actual length instead. Measure the incoming filament, not the strand leaving the nozzle.

For example, request 100 mm. If the mark moves from 120 mm to 24 mm, the actual feed is `120 − 24 = 96 mm`. That is 4 mm short, or 4% below the request.

## Why Marlin and Klipper use opposite corrections

- **Marlin** stores the number of steps needed to move one millimeter. Multiply the current value by requested feed divided by actual feed. In this example, `93 × 100 / 96 = 96.875` steps per mm.
- **Klipper** uses the travel per rotation. Multiply the current value by actual feed divided by requested feed. Here, `22.68 × 96 / 100 = 21.7728`. Rounded to three decimals, the new value is `21.773`.

The calculator copies only the number with a decimal point and never connects to the printer. Follow your firmware documentation to apply the setting and retest. See [Klipper's rotation distance guide](https://www.klipper3d.org/Rotation_Distance.html).

## When to repeat the measurement

If readings vary between runs, check for slipping gears, spool drag or a partial clog before adjusting calibration. A consistent feed can still produce poor prints if the slicer's flow multiplier is wrong or the hotend cannot melt filament fast enough. Check the [volumetric flow rate](/tools/3d-printing-flow-rate-calculator/) separately. To plan the next print, [estimate the filament left on your spool](/tools/remaining-filament-calculator/).
