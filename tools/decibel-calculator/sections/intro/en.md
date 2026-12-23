## How to add decibels

Two independent fans that each produce 60 dB at your desk give about **63.01 dB** together. Ten such fans give 70 dB. Decibels use a logarithmic scale, so doubling the sound energy adds about 3 dB. This does not mean the sound seems twice as loud.

Enter the level from each source alone at the same listening position. Add rows for more sources. The calculator converts each level to a linear ratio, sums the ratios and converts back to decibels.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

A quieter source can make little difference. Combining 70 dB and 60 dB gives about 70.41 dB, only 0.41 dB above the louder source.

## How to subtract background noise

Measure the total with the equipment running, then turn it off and measure the background without moving the meter. For a total of 65 dB and a background of 60 dB, the difference is 5 dB, but the equipment alone contributes about **63.35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

The total must exceed the background. A gap below 3 dB makes the estimate sensitive to measurement errors. Try again when the room is quieter.

## Which readings can I combine?

Use independent, simultaneous sources with a common reference, frequency weighting and averaging time. For example, keep all readings in dB(A) and interpret the result in dB(A). Avoid mixing A-weighted and C-weighted readings.

Phase-locked signals can reinforce or cancel each other. Measurements taken over successive periods require time averaging for exposure calculations. For room measurements, see the [Reverberation Time Calculator](/tools/reverberation-time-calculator/) and [Room Mode Calculator](/tools/room-mode-calculator/).
