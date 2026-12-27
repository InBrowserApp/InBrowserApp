## How long should a subwoofer port be?

For a **50 L** box tuned to **35 Hz** with one round port of **10 cm inside diameter**, the estimated physical length is **31.15 cm (12.26 in)**. This assumes one opening sits flush in the front panel and the other opens freely inside the box. Include the panel thickness if the hole through it forms part of the port.

Enter the net air volume, inside diameter and number of identical ports. The result is the length of **each** port. To check an existing box, choose **Tuning frequency** and enter the measured length of one port.

## Net volume and port area

Start with the [volume of the empty box](../volume-calculator/) using its inside dimensions. Subtract the space taken up by the driver, braces and the portions of the port tubes inside the box, including the air in those tubes. If the calculated length changes how much space the tubes occupy, update the net volume and calculate again.

Two ports of the same diameter double the open area. Keeping the same net volume and tuning then requires longer tubes. Check that each tube fits and that the inner opening has room for air to move.

## Port length formula and end correction

For a bass reflex enclosure, a common approximation to the Helmholtz model is `L = 23562.5 × N × D² / (V × f²) − k × D`. Here `L` and `D` are physical length and inside diameter in centimeters, `V` is net volume in liters, `f` is tuning frequency in hertz and `N` is the number of ports. Total opening area is `N × π × D² / 4`.

Air just outside each end also moves. The correction `k × D` accounts for this extra acoustic length. Use `k = 0.732` for one end flush in a broad panel and one free, `0.614` for two free ends or `0.850` for two flanged ends. A flange here is a surrounding flat surface, not a rounded flare.

This estimate does not model slot ports, large flares, nearby walls or air velocity. Verify tuning by measurement before fixing the tubes permanently. For electrical connections, use the [Subwoofer Wiring Calculator](../subwoofer-wiring-calculator/).
