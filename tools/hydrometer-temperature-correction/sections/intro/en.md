## How to correct a hydrometer reading

Read the specific gravity (SG) scale on your brewing hydrometer and measure the temperature of the same sample. Check the stem or instructions for the **calibration temperature**. Common markings include 20 °C (68 °F) and 60 °F (about 15.56 °C). Use the marking on your instrument, even if the room is warmer or cooler.

Enter the measured SG as `1.050` or `1050`. For a sample at **30 °C** and a hydrometer calibrated at **20 °C**, the corrected SG is about **1.0526**. The change is +0.0026. If both temperatures match, the reading stays the same.

## Why does temperature change the reading?

Warm wort generally expands and becomes less dense, so the hydrometer sinks farther. The calculator estimates the reading at the calibration temperature using a common brewing correction. It converts temperatures to Fahrenheit and multiplies the measured SG by the ratio of two temperature factors.

`SG × f(sample) / f(calibration)`

`f(T) = 1.00130346 − 0.000134722124 T + 0.00000204052596 T² − 0.00000000232820948 T³`

The factor is a cubic approximation based on water density. The calculator covers 0–40 °C (32–104 °F). Four decimal places help with subsequent calculations. They do not increase the instrument’s precision.

## Before calculating alcohol by volume

Cool a hot sample before measuring. For best results, measure close to the calibration temperature and use the manufacturer’s table when available. Remove bubbles that cling to the hydrometer. Temperature correction cannot fix a sticking float or a miscalibrated instrument.

Correct the original and final gravity readings separately, then copy each value into the [ABV calculator](/tools/abv-calculator/). Skip readings that have already been corrected. This calculation is for a floating brewing hydrometer with an SG scale. A refractometer estimates sugar content in degrees Brix from the refractive index. An alcoholmeter is calibrated for mixtures of ethanol and water. Neither scale gives a specific gravity reading to enter here.
