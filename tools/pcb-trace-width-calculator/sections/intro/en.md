## Choosing a PCB trace width

Enter the continuous current, copper thickness and allowed temperature rise. Compare the outer and inner layers before routing a power rail. To check an existing route, choose **Find current** and enter its narrowest width in millimeters or mil. One mil is 0.001 inch, or 0.0254 mm.

Subtract the ambient temperature from the target trace temperature. For a board at 40 °C with a target trace temperature of 50 °C, enter 10 °C. Copper weight is given in ounces per square foot. The presets use 35 µm per oz/ft². Choose a custom thickness if your fabricator specifies a different finished value.

## Example for a 2 A trace

With 35 µm copper and a 10 °C rise, the estimate is **0.78144 mm** on an outer layer and **2.0329 mm** on an inner layer. The model assumes that surface traces dissipate heat more easily. Round the width up to a practical routing grid and check the narrowest sections in the [Gerber viewer](../gerber-viewer/).

## Formula and limits

The conventional IPC-2221 curve fit is `I = k × ΔT^0.44 × A^0.725`. Current I is in amperes, ΔT is in degrees Celsius and A is the copper cross-sectional area in square mils. The coefficient k is 0.048 for outer layers and 0.024 for inner layers. To find width, solve for area and divide by copper thickness in mil.

The calculator flags extrapolation beyond 400 mil width, 35 A outside or 17.5 A inside, a rise outside 10–100 °C or copper outside 0.5–3 oz/ft². Even within these ranges, nearby planes, airflow, vias and board construction can change the temperature. Check critical designs against IPC-2152 guidance and test the actual board.

This thermal estimate does not set an acceptable voltage drop. Long traces may need more copper. Use [Ohm’s law](../ohms-law-calculator/) to check the drop from a known trace resistance.
