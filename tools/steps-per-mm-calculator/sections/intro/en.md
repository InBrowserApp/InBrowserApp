## How many step pulses move an axis by 1 mm?

Use the motor's full-step count, the driver's microstep setting and the distance the carriage travels in one motor revolution. Divide the number of pulses per turn by that travel to get **steps per millimeter**.

A 1.8° motor takes `360 / 1.8 = 200` full steps per turn. At 1/16 microstepping the controller sends `200 × 16 = 3200` pulses per turn. Use the subdivision configured for the driver's step input. Internal interpolation to a higher resolution does not change this pulse count.

## Timing belts and lead screws

For a belt axis, multiply the spacing between belt teeth by the number of teeth on the **drive pulley**. With a 2 mm pitch and 20 teeth, one turn advances the belt 40 mm. The setting is `3200 / 40 = 80` steps/mm. One pulse represents 0.0125 mm, or 12.5 µm, of nominal travel.

For a screw axis, enter the **lead** directly if the specification gives travel per turn. Otherwise, multiply the thread pitch by the number of starts. Pitch is the axial spacing between adjacent threads. Count the independent thread starts at the end of the screw. A 2 mm pitch with four starts gives `2 × 4 = 8 mm` per turn and `3200 / 8 = 400` steps/mm. Using 2 mm as the lead would make the setting four times too high.

## Which value goes into the controller?

Marlin and GRBL use steps per millimeter for linear axes. Klipper uses `rotation_distance` in millimeters with the motor step count and microsteps configured separately. For the examples above, that distance is 40 for the belt and 8 for the screw. Changing the microstep setting changes the pulse count but leaves the mechanical travel per turn unchanged.

These calculations assume a directly coupled pulley or screw and one unit of carriage travel per unit of belt or nut travel. Gear reductions and moving pulley systems need their actual transmission ratios. Backlash, flex and motor loading can limit positioning accuracy. Check the setup with a short, slow move where the axis has room to travel. For measured filament feed, use the [extruder calibration calculator](/tools/extruder-calibration-calculator/).
