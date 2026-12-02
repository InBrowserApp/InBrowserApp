## Plot the frequency response of an RC or RLC filter

Choose a low-pass, high-pass, or band-pass filter and enter the component values in familiar units such as kΩ, nF, or mH. The two Bode plots share a logarithmic frequency axis. Gain in decibels shows how the filter changes the amplitude of a sinusoidal input, and phase in degrees shows how the output shifts relative to that input. Move the frequency marker or type a frequency for an exact reading. The plots focus on the region around the cutoff or resonance.

The circuit drawing identifies which component supplies the output voltage. In an RC circuit, read across the capacitor for a low-pass response or across the resistor for a high-pass response. In a series RLC circuit, read across the capacitor for low-pass, the resistor for band-pass, or the inductor for high-pass.

## Cutoff, resonance, and bandwidth

For an RC filter the cutoff frequency is 1/(2πRC). At cutoff the magnitude is 1/√2 of the passband voltage, about −3.01 dB. For example, a 1 kΩ resistor and a 100 nF capacitor give a cutoff near 1.59 kHz. The phase at cutoff is −45° for low-pass and +45° for high-pass.

For a series RLC circuit the inductive and capacitive reactances cancel at 1/(2π√(LC)). The quality factor Q is √(L/C)/R. A larger Q gives a narrower band-pass response, and its −3 dB bandwidth is R/(2πL). For RLC low-pass and high-pass filters, the frequency shown is the series resonant frequency. The gain there depends on Q, and the magnitude peak or cutoff can occur at a different frequency.

## What the plots model

The calculation uses ideal components, a zero-impedance source, and an unloaded output. Source resistance, a connected load, and real component losses can shift the response, especially around resonance. Use the curves to compare values and predict trends before adding those details to a circuit model or measuring a prototype.
