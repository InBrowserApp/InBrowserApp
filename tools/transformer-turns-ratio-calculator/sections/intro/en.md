## How to calculate transformer turns ratio

For an ideal transformer, the ratio of winding turns equals the ratio of AC voltages. Use RMS voltages measured across the corresponding windings. The calculator always lists **primary first, secondary second**.

**Np / Ns = Vp / Vs**

N is the number of turns and V is the voltage. The subscripts p and s refer to the primary and secondary windings. A **4:1** transformer steps voltage down to a quarter. A **1:4** transformer raises voltage fourfold. A **1:1** ratio leaves the ideal voltage unchanged.

## Find secondary voltage or winding turns

- With **200 primary turns** and **50 secondary turns**, the ratio is **4:1**. At **24 V** on the primary, the secondary voltage is 24 × 50 / 200 = **6 V**.
- For a target of **5 V** from **24 V** with **200 primary turns**, the ideal secondary count is 200 × 5 / 24 ≈ **41.67 turns**. The nearest whole count is **42**, giving 24 × 42 / 200 = **5.04 V**.

Leave the optional field empty if you only need the ratio. Whole turns are rounded to the nearest positive integer, with ties rounded up.

## Why can the measured voltage differ?

Winding resistance and leakage reactance affect the voltage under load. This calculation does not determine safe operating voltage, current rating, core size or insulation. For a resistive DC circuit, use the [Voltage Divider Calculator](/tools/voltage-divider-calculator/).
