## How to change shutter speed without darkening a photo

Start with a shot that looks right. At f/8, 1/125 s and ISO 100, a runner might look blurred. Choose ISO as the value to calculate, keep f/8 and set the new shutter speed to 1/500 s. The shorter exposure lets in one quarter as much light. Raising ISO to 400 restores similar brightness but may make noise more visible.

Another option is to keep ISO 100 and open the lens to f/4. This admits four times as much light per second and reduces depth of field. Try the [depth of field simulator](../depth-of-field-simulator/) to see how much of the scene stays sharp.

## How equivalent exposure is calculated

For a steady scene, the calculator keeps `t × ISO / N²` constant. Here `t` is shutter time in seconds and `N` is the f-number. ISO changes how the camera renders the captured light. It does not increase the light arriving at the sensor.

The reference exposure value normalized to ISO 100 is `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. A change of one stop doubles or halves brightness.

## Why does the nearest setting differ?

Camera dials use rounded labels such as f/5.6. The calculator uses the numbers shown, then selects the closest common setting by comparing stops. A positive difference means a brighter photo and a negative difference means a darker one. Your camera and lens may offer a smaller range.

Keep lighting and filters unchanged. For a long exposure with a new neutral density filter, use the [ND filter calculator](../nd-filter-calculator/).
