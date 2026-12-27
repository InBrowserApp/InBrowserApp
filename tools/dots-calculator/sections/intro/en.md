## How to calculate a DOTS score

DOTS (Dynamic Objective Team Scoring) adjusts a powerlifting total for bodyweight. It helps compare performances across weight classes. Choose the men's or women's formula and enter your actual weigh-in weight, even if it is below the limit for your class.

Use a recorded total or enter your best successful squat, bench press and deadlift from the same meet. If you enter pounds, the calculator converts both bodyweight and total to kilograms using 1 lb = 0.45359237 kg.

## Example for an 83 kg lifter

A squat of 210 kg, a bench press of 140 kg and a deadlift of 250 kg give a **600 kg total**. At 83 kg, the men's coefficient is about 0.675087. Multiplying 600 by the full coefficient gives **405.05 DOTS points**.

To work backwards, choose **Target DOTS score**. Divide the target by the coefficient. For 400 points at the same bodyweight, the required total rounds up to 592.52 kg. If the meet allows only 2.5 kg increments, the next attainable total is 595 kg. Use the [barbell plate calculator](/tools/barbell-plate-calculator/) to plan the plates for a lift.

## How bodyweight affects the coefficient

The coefficient is 500 divided by a fourth-degree polynomial in bodyweight. Following [OpenPowerlifting](https://gitlab.com/openpowerlifting/opl-data/-/blob/main/crates/coefficients/src/dots.rs), the men's formula uses 40 to 210 kg and the women's formula uses 40 to 150 kg. Outside these ranges, the nearest endpoint determines the coefficient. The lifted total stays unchanged.

DOTS, Wilks and IPF GL use different formulas. Compare scores calculated with the same system and similar equipment rules. For an estimate from a training set, try the [one rep max calculator](/tools/one-rep-max-calculator/).
