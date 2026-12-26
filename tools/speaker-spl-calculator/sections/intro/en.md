## How loud will a speaker be at your seat?

Find sensitivity on the speaker’s data sheet and select the matching reference. Enter the distance from one speaker to your seat and the power delivered to that speaker. The result estimates the sound pressure level (SPL) on the speaker’s axis. Enter a target SPL to see the watts needed at the same distance.

A speaker rated at 90 dB for 1 watt at 1 meter produces about **90 dB SPL at 2 meters with 4 watts**. Doubling the distance reduces the level by about 6 dB. Quadrupling the power restores it.

`L = S + 10 log₁₀(P) − 20 log₁₀(d)`

Here S is sensitivity at 1 W and 1 m, P is power in watts and d is distance in meters. For a target of **80 dB SPL** at 2 meters, this speaker needs just **0.4 W**. A peak 10 dB higher needs ten times as much power.

## Why does the 2.83 V rating matter?

At a nominal 8 Ω, 2.83 V corresponds to about 1 W. At 4 Ω it is about 2 W. A 4 Ω speaker rated at 90 dB with 2.83 V has a sensitivity of about **87 dB at 1 W**. The calculator uses the nominal impedance to estimate the reference power.

`P = V² / R`

## What the estimate leaves out

The model assumes a single point source in a free field, away from the near field. Reflections, placement, frequency and multiple speakers can change the reading. Impedance varies with frequency, and amplifier clipping or speaker compression can limit peaks. Calculated watts do not establish safe listening levels or power handling.

Use the [Decibel Calculator](/tools/decibel-calculator/) for independent sound sources or the [Headphone Power Calculator](/tools/headphone-power-calculator/) for headphones rated in dB/mW or dB/V.
