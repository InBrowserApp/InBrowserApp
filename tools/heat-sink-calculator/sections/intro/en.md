## What heat sink do I need?

Use the maximum thermal resistance to shortlist heat sinks for one power device under a steady load. A lower rating in °C/W means less temperature rise for the same heat flow. A rating in K/W has the same numerical value. Compare ratings at the airflow and mounting orientation you expect inside the enclosure.

Enter **power dissipated as heat**, not the power delivered to the load. For example, a linear regulator dropping 5 V at 2 A dissipates about 10 W if you neglect its own supply current. For a resistive load, the [Ohm’s law calculator](../ohms-law-calculator/) can help find the power.

Use the warmest expected air temperature near the heat sink. Choose a design limit below the device’s absolute maximum junction temperature. Look up **RθJC** for the case surface connected to the heat sink. Use **RθCS** for the thermal pad or paste and mounting contact. Do not substitute junction-to-ambient resistance for either value.

## How is heat sink thermal resistance calculated?

The largest allowable heat sink to ambient resistance is `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. With 10 W, ambient air at 40 °C, a junction limit of 100 °C, 1.5 °C/W from junction to case and 0.5 °C/W across the interface, the heat sink must be rated at **4 °C/W or less**. The displayed maximum rounds down when necessary.

Enter a candidate rating of 3 °C/W to check the temperatures. Starting at 40 °C, add 30 °C across the heat sink, 5 °C across the interface and 15 °C inside the device. The heat sink base reaches 70 °C, the case 75 °C and the junction 90 °C. That leaves 10 °C of margin.

## When does this estimate apply?

This series model assumes almost all heat flows through the case and heat sink. It does not model significant heat flow through the circuit board, shared heat sinks or short pulses. Airflow, contact pressure and power losses can change in operation. Verify temperatures under worst-case conditions before relying on the estimate.
