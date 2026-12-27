## What size fuel injectors do I need?

For port injection, start with your target power at the crankshaft, the number of equal injectors, their maximum duty cycle and the engine’s brake specific fuel consumption (BSFC). Use mechanical horsepower or kilowatts, not power measured at the wheels. The [horsepower calculator](/tools/horsepower-calculator/) can convert torque and engine speed to power.

At 200 hp and a BSFC of 0.50 lb/(hp·h), the engine needs 100 lb of fuel per hour. With four injectors at 80% duty, each needs a static rating of `100 / (4 × 0.80) = 31.25` lb/h. At a density of 0.75 kg/L, that is about 315 cc/min per injector. Static flow is measured with the injector held open. The engine consumes less than the sum of those ratings at partial duty.

## How much power can my injectors support?

Choose engine power and enter the rated flow of one injector. Multiply its mass flow by the injector count and duty fraction, then divide by BSFC. Four 500 cc/min injectors at the example density, duty and BSFC give about 317.5 hp. This is a fuel supply estimate. Actual output also depends on airflow, combustion and tuning.

## Choosing BSFC, fuel density and duty cycle

BSFC is the mass of fuel used per unit of shaft energy. Use a measured value near the target operating point for the intended fuel. The example 0.50 lb/(hp·h) is about 304.14 g/(kW·h). A higher BSFC requires more flow for the same power. [Engine displacement](/tools/engine-displacement-calculator/) alone cannot determine BSFC.

The conversion uses `1 lb = 453.59237 g` and `1 cc = 1 mL`. Fuel density varies with blend and temperature. Use a rating for the operating pressure difference between the fuel rail and intake manifold. The example 80% duty leaves part of the cycle available. At 100% there is no reserve. Check opening delay, fuel supply and manufacturer limits separately. This model does not cover direct injection or staged injectors.
