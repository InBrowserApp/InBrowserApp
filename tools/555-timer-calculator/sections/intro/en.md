## Which 555 timer mode should I use?

Choose **Astable** for a repeating signal, such as an LED flasher or a tone generator. Choose **Monostable** for one pulse after a trigger. Enter each resistance and the timing capacitance, then select their units. The graph shows the ideal output at pin 3. The duty cycle is the percentage of each period that the output stays high.

## Astable frequency and duty cycle

In the classic NE555 oscillator, RA connects the positive supply to discharge pin 7. RB connects pin 7 to pins 2 and 6, which are joined. The capacitor runs from that junction to ground. It charges through both resistors from one third to two thirds of the supply voltage and discharges through RB.

With resistance in ohms and capacitance in farads, the times are in seconds. The high time is `ln(2) × (RA + RB) × C` and the low time is `ln(2) × RB × C`. Add them to get the period. Frequency is the reciprocal of the period. Divide the high time by the period to get the duty ratio.

For **10 kΩ, 47 kΩ and 10 µF**, the output stays high for about 395.1 ms and low for 325.8 ms. That gives **1.387 Hz** and **54.81%** duty. With positive resistors this circuit always exceeds 50% duty because charging takes longer than discharging.

## Monostable pulse width

In one-shot mode, a resistor connects the supply to pins 6 and 7 and the capacitor connects that junction to ground. A brief low pulse at pin 2 starts the timing interval. The capacitor charges from zero to two thirds of the supply voltage. The output pulse lasts `ln(3) × R × C`, often rounded to `1.1 × R × C`. With 10 kΩ and 10 µF this is about **109.86 ms**.

These estimates assume ideal thresholds and the standard circuit without steering diodes. Component tolerances, capacitor leakage and switching delays affect actual timing. Check the data sheet for your device. Use the [RC time constant calculator](../rc-time-constant-calculator/) to explore capacitor voltage or the [LED resistor calculator](../led-resistor-calculator/) to choose a current-limiting resistor.
