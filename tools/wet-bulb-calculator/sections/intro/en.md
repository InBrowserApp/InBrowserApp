## How much can evaporation cool the air?

The ordinary air temperature is the **dry-bulb temperature**. As water evaporates into unsaturated air, it absorbs heat. The thermodynamic wet-bulb temperature estimates where this cooling would stop if the air reached saturation without exchanging heat with its surroundings.

At **30 °C, 50% relative humidity and 1013.25 hPa**, the wet bulb is about **22.0 °C (71.6 °F)**. The 8.0 °C difference is called the wet-bulb depression. It gives an ideal limit for direct evaporative cooling. Real coolers usually deliver a smaller drop. At 100% relative humidity the temperatures coincide.

## Which pressure should I enter?

Use station pressure at the measurement site. Many weather apps show pressure corrected to sea level. That value can be too high at elevation. One millibar equals one hectopascal (hPa). Multiply kilopascals by 10 to get hPa. At the same 30 °C and 50% humidity, changing the pressure to 850 hPa lowers the estimate to about 21.6 °C.

## How the calculation works

The calculator uses ASHRAE psychrometric equations. Relative humidity as a fraction times saturation vapor pressure gives vapor pressure `e`. With total pressure `P` in the same units, the humidity ratio is `W = 0.621945 × e / (P − e)` in kilograms of water vapor per kilogram of dry air. The display uses grams per kilogram.

For temperature `T` in °C, moist air enthalpy is `1.006T + W(2501 + 1.86T)` in kJ per kilogram of dry air. The solver narrows the temperature interval until the saturation energy balance matches the input humidity ratio. Below freezing it uses ice for the wet surface. If both ice and water give a solution near freezing, the calculator uses the liquid-water result. A liquid wick can give a different reading near freezing.

## Wet bulb, dew point and heat stress

The [dew point](/tools/dew-point-calculator/) is the temperature at which cooling air without adding moisture brings it to saturation. The [heat index](/tools/heat-index-calculator/) estimates how hot humid air feels in shade. Assessing heat stress with WBGT requires additional measurements, including radiant heat. This calculation cannot determine a safe exposure time.
