## Which resistors set the LM317 output voltage?

The LM317 maintains about 1.25 V between OUT and ADJ. Connect R1 from OUT to ADJ and R2 from ADJ to ground. R1 carries `1.25 / R1` amperes. The adjustment pin adds a small current to the current through R2, so a larger R2 makes that extra voltage more noticeable.

- To check a pair of resistors, use `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)`.
- To choose R2 for a target voltage, use `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)`.

Use ohms and amperes in the formulas. The calculator takes microamperes, so 50 µA means 0.00005 A. For a 1.25 V target, R2 is zero and ADJ connects directly to ground.

## How close can you get to 5 V?

With R1 at 240 Ω and a typical adjustment current of 50 µA, a 5 V target needs about **713.15 Ω**. The nearest E24 value is 680 Ω, giving **4.82567 V**. The calculator picks the lower resistance in a tie. For a closer match, try the [resistor combination calculator](../resistor-combination-calculator/) and check the resulting pair here.

With R2 at 720 Ω the simplified formula gives 5 V when you enter 0 µA. With 50 µA the same resistors give **5.036 V**. These figures are nominal. Reference voltage, adjustment current and resistor tolerances affect the measured output.

## Why might the measured output differ?

The [TI LM317 datasheet](https://www.ti.com/lit/ds/symlink/lm317.pdf) lists a minimum load requirement of up to 10 mA at a 40 V input-to-output difference. With R1 at 240 Ω, only about 5.21 mA flows through R1. Without enough additional load the output can rise above the estimate.

Regulation can require up to 3 V of headroom above the output. Check the input-to-output differential, load current and power limits for your device. The regulator dissipates roughly the voltage drop times the load current as heat. Use the [heat sink calculator](../heat-sink-calculator/) to estimate junction temperature.
