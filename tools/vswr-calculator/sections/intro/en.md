## How much power does a 2:1 VSWR reflect?

Select VSWR and enter 2. About 11.11% of the incident power is reflected. For 100 W arriving at the antenna port, about 11.11 W returns and 88.89 W is accepted. The mismatch loss is about 0.512 dB. Some accepted power may become heat, so this reading alone cannot tell you the radiated power.

## Return loss and S11 have opposite signs

A network analyzer displaying S11 in log magnitude shows −20 dB where a data sheet might specify 20 dB of return loss. Choose the reading you have and keep its sign. Both give a reflection coefficient magnitude of 0.1, a VSWR of about 1.22:1 and just 1% reflected power. Higher return loss means less reflection.

## Converting between RF measurements

For a passive port with a real reference impedance, let `r = |Γ|` be the reflected voltage amplitude divided by the incident amplitude. The reflected power fraction is `r²`. The voltage standing wave ratio is `(1 + r) / (1 − r)`. Return loss is `−20 log₁₀(r)` dB and mismatch loss is `−10 log₁₀(1 − r²)` dB.

A perfect match gives 1:1 VSWR and infinite return loss. At total reflection the VSWR is infinite and the return loss is zero. Use 0% or 100% reflected power to check these limits. Compare measurements at the same frequency and reference plane. A lossy feed line can hide a poor antenna match. When [tuning a dipole](/tools/dipole-antenna-length-calculator/), a low VSWR alone does not prove resonance or reveal the sign of the [reactance](/tools/reactance-calculator/).
