## How to convert dBu and dBV to volts

Check the output level of an audio interface against the input specification of a mixer or amplifier. Enter the level in its original unit. To work back from a meter reading, edit the RMS voltage instead.

Both scales describe voltage ratios. This converter uses the common rounded reference of **0.775 V RMS for 0 dBu** and **1 V RMS for 0 dBV**. Some specifications use the historical reference of approximately 0.7746 V for dBu, so the last digits may differ.

- From dBu, use `V RMS = 0.775 × 10^(dBu / 20)`.
- From dBV, use `V RMS = 10^(dBV / 20)`.
- From voltage, use `level = 20 × log₁₀(V RMS / reference)`. Zero volts has no finite decibel level.

## What is the difference between +4 dBu and −10 dBV?

A professional nominal line level of **+4 dBu** is about **1.228 V RMS**. A common consumer level of **−10 dBV** is about **0.316 V RMS**. The difference is about **11.79 dB** because the reference voltages differ. Check the maximum input level separately when assessing clipping.

## Reading a sine wave on an oscilloscope

For a sine wave centered on zero, peak voltage is RMS voltage times `√2`. Peak-to-peak voltage is twice the peak. A **2 Vpp** sine wave has a peak of **1 V** and an RMS voltage of about **0.707 V**. Music and other waveforms can have different peak-to-RMS ratios.

Digital dBFS readings need a calibration value from the interface to give an analog voltage. Sound pressure in dB SPL also depends on the transducer. To estimate power into a resistive load, use the [Ohm’s Law Calculator](/tools/ohms-law-calculator/) with RMS voltage and resistance. For headphone sensitivity and listening levels, see the [Headphone Power Calculator](/tools/headphone-power-calculator/).
