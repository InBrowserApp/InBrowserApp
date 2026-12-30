## How much water vapor is in the air?

At **20 °C (68 °F) and 50% relative humidity**, each cubic meter of air contains about **8.62 g** of water vapor. At 30 °C and the same relative humidity, it contains about **15.14 g**. The percentage alone does not tell you how much moisture is present.

Enter temperature and relative humidity measured at the same place and time. Absolute humidity is the mass of water vapor per volume of air, in g/m³. Relative humidity compares the actual vapor pressure with the saturation pressure at that temperature.

## How to estimate the change for a room

For a rectangular room, multiply length by width by ceiling height. A room measuring 5 × 4 × 2.5 m has a volume of **50 m³**. At 20 °C and 50% relative humidity, its air contains about **431.20 g** of water vapor. To reach 30% at the same temperature, about **172.48 g** must leave the air.

The calculator uses unrounded densities before multiplying by volume. It assumes uniform conditions in a closed space. Air exchange, occupants and moisture stored in furniture or walls affect real rooms. This is a one-time change, not a humidifier or dehumidifier rating per hour. Use the [air changes per hour calculator](../air-changes-per-hour-calculator/) to check ventilation.

## Absolute humidity formula

For temperature T in °C, the Magnus approximation gives saturation pressure over liquid water in pascals. Below freezing, saturation over ice differs.

- `es = 610.94 × exp(17.625 × T / (243.04 + T))`
- `e = es × RH / 100`, where RH is the relative humidity in percent.
- `AH = 1000 × e / (461.5 × (T + 273.15))` in g/m³, using the ideal gas law for water vapor.

For the temperature at which condensation may start, use the [dew point calculator](../dew-point-calculator/). For grams of vapor per kilogram of dry air, use the humidity ratio in the [wet bulb calculator](../wet-bulb-calculator/).
