## How much power do my headphones need?

Find the sensitivity and nominal impedance of your wired headphones. Select the sensitivity unit printed on the spec sheet. **dB/mW** gives the sound pressure level (SPL) at 1 milliwatt. **dB/V** gives it at 1 volt RMS. Changing the selector tells the calculator how to interpret the number you entered. The results show the equivalent rating in the other unit. If the spec lists only dB, check with the manufacturer whether it was measured at 1 mW or 1 V.

Enter your target level and add headroom for short peaks. For example, 80 dB SPL with 20 dB of headroom calls for output capable of 100 dB SPL. This is an amplifier sizing example. Sustained exposure to high levels can damage hearing.

## From sensitivity to milliwatts and volts

For headphones rated at 100 dB/mW and 32 Ω, reaching 100 dB SPL takes **1 mW per channel**. That corresponds to about 0.179 V RMS and 5.59 mA RMS. The equivalent sensitivity is 114.95 dB/V. At the same impedance, headphones rated at 100 dB/V need 1 V RMS or 31.25 mW to reach the same level.

Let R be the impedance in ohms and L the target SPL plus headroom. For a sensitivity S in dB/mW, calculate power P in milliwatts. For a rating in dB/V, first subtract `10 × log₁₀(1000 / R)` from that rating to get S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Comparing a DAC or headphone amplifier

Compare the result with the amplifier’s per-channel rating at the same impedance. A 32 Ω power rating alone cannot tell you how much voltage the amplifier supplies at 300 Ω. Voltage and current are RMS equivalents for the selected level. Instantaneous waveform peaks can be higher.

The estimate treats the headphones as a resistive load. Impedance and sensitivity can vary with frequency, fit and measurement method. The result cannot measure actual exposure or predict a volume knob setting. Use [Ohm’s Law Calculator](/tools/ohms-law-calculator/) to check electrical ratings or the [Decibel Calculator](/tools/decibel-calculator/) to combine independent sound levels.
