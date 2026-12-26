## What does 10S3P mean on a battery pack?

The pack has **10 groups in series** (10S), each with **3 cells in parallel** (3P). Enter the nominal voltage and rated capacity of **one cell**. Use the nominal voltage printed on the cell or listed in its datasheet. The fully charged voltage is higher.

For a 3.6 V cell rated at 3000 mAh (3 Ah), a 10S3P pack has:

- **30 cells** from 10 × 3.
- **36 V** nominal voltage from 10 × 3.6 V.
- **9 Ah** capacity from 3 × 3 Ah.
- **324 Wh** nominal energy from 36 V × 9 Ah.

## Why compare watt-hours instead of amp-hours?

Series groups add voltage. Parallel cells add capacity in amp-hours. Change the same 30 cells to **5S6P** and the ratings become **18 V and 18 Ah**. The nominal energy stays at **324 Wh**. Twice the amp-hours at half the voltage gives the same energy. The packs are not interchangeable just because their energy matches.

## How long will the pack last?

Use the [battery runtime calculator](../battery-runtime-calculator/) with the pack’s watt-hours and the average load in watts. Usable energy depends on temperature, age, discharge rate, cutoff voltage and conversion losses.

These calculations assume identical, matched cells. The ratings alone cannot establish safe current limits, charger compatibility or protection requirements.
