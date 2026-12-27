## Convert between shutter angle and shutter speed

Choose the frame rate the camera records. Enter the shutter angle to find the exposure time, or select shutter speed and enter a fraction such as `1/50` to find the angle. The comparison shows how to keep the same angle when changing frame rates. Use the closest available camera setting and check the actual angle if the exact speed is unavailable.

A rotary film shutter exposes each frame through an opening measured in degrees. Digital cameras use the same convention to describe how much of each frame interval collects light.

- Exposure time in seconds = shutter angle ÷ (360 × frames per second).
- Shutter angle = exposure time in seconds × frames per second × 360.

At 24 fps, `1/50` s gives 172.8°. At 25 fps the same speed gives 180°. An angle of 360° spans a whole frame interval, the upper limit for this calculation. Camera readout may limit the longest exposure available.

## What does the 180° shutter rule mean?

At 180° the shutter is open for half of each frame interval. At 24 fps that is `1/48` s, about 20.83 ms. At 60 fps it becomes `1/120` s. If you record at 120 fps and play back at 24 fps for slow motion, use **120 fps** in the calculator. A 180° shutter then calls for `1/240` s.

A smaller angle reduces motion blur and lets in less light. A larger angle gives more blur at the same frame rate. The 180° rule is a starting point. Test under the actual lights because LED dimming and mains-powered fixtures can cause flicker even at 180°.

## Fractional frame rates

The 23.976, 29.97 and 59.94 fps presets use `24000/1001`, `30000/1001` and `60000/1001` fps. A custom frame rate uses the number you enter. For example, 180° at the 23.976 preset gives about `1/47.952` s.

Use the [SMPTE timecode calculator](/tools/timecode-calculator/) to convert frame numbers to timeline positions. If the picture is too bright at your chosen shutter speed, the [ND filter calculator](/tools/nd-filter-calculator/) shows how much light a filter transmits.
