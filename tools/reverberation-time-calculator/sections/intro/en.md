## Estimate reverberation time in a room

RT60 is the time it takes the sound level to fall by 60 dB after the source stops. Enter the inside **Length**, **Width**, and **Height** of a rectangular room in meters or feet. Give the **Floor**, **Ceiling**, and **Walls** an absorption coefficient. The estimates and decay curves update as you edit the room.

## Choose absorption coefficients

A coefficient of 0 represents an ideal reflecting surface, and 1 represents complete absorption. Use values from product data for the same octave band, for example 500 Hz. The walls field represents all four walls. For a mix of materials, average the coefficients by their surface areas. For a 6 × 4 × 2.7 m room with coefficients of 0.15 for the floor, 0.10 for the ceiling, and 0.20 for the walls, the equivalent absorption area is 16.8 m². The estimates are about 0.62 s with Sabine and 0.57 s with Eyring.

## Compare the Sabine and Eyring estimates

Sabine estimates RT60 as `0.161 × V / A`, where `V` is the volume in cubic meters and `A` is the sum of each surface area times its coefficient. Eyring uses `0.161 × V / [−S × ln(1 − A/S)]`, where `S` is the total surface area. The values are close at low average absorption and diverge as absorption increases. Each decay curve shows the relative level from the moment the source stops to the point it reaches −60 dB.

## Understand the room model

Both formulas assume sound is spread throughout the room and absorption is distributed across its surfaces. The calculation uses one frequency band and surface absorption, with air absorption omitted. A real room can decay at different rates across frequencies or positions, especially near a low-frequency resonance. Compare treatment scenarios with the estimate, and check the final room with a measurement.
