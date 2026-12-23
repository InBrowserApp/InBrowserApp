## How fast does sound travel in air?

At 20 °C (68 °F), sound travels at about 343.23 m/s or 1126.09 ft/s in dry air. One meter takes about 2.91 ms. Enter the air temperature to update the speed. Changing between Celsius and Fahrenheit converts the temperature.

Enter a distance in meters or feet to get the one-way travel time. If you know the delay in milliseconds, edit that value to find the distance instead. When you change the temperature, the last value you entered stays fixed.

## How to calculate speaker delay

Measure the path from each speaker to the same listening position. If one speaker is 15 m away and the other is 5 m away, enter the 10 m difference. At 20 °C, sound from the farther speaker arrives about 29.13 ms later. To align simultaneous signals at that position, delay the nearer speaker by that amount. Check the result by measurement because electronics can add latency.

For an echo, the travel time includes the trip to the reflecting surface and back. If the source and receiver are together, divide the calculated distance by two to estimate the distance to the surface.

## Temperature and the speed of sound

The dry-air estimate uses the ideal gas equation for sound speed, `c = √(γRT)`. Here `γ = 1.4`, `R = 287.05 J/(kg·K)` and `T` is the temperature in kelvin. Add 273.15 to the Celsius temperature to get kelvin. For a distance `d` in meters, the time in milliseconds is `1000 × d / c`.

The calculator covers −50 to 100 °C. It assumes dry, still air at one temperature. Humidity, wind and temperature gradients affect real travel times. Water and solids require different models. Use the calculated speed in the [wavelength calculator](/tools/wavelength-calculator/) to find the wavelength of a tone, or explore [room modes](/tools/room-mode-calculator/) to understand low-frequency resonances.
