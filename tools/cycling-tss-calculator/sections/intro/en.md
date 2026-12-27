## How to calculate cycling TSS

Enter your functional threshold power (FTP) for the date of the ride and the normalized power (NP) reported by your bike computer or training app. Use the time the activity timer was running, excluding pauses. You can enter 90 minutes or 1 hour and 30 minutes. Blank time fields count as zero.

To import a ride, open a FIT activity with one cycling session. The calculator reads the recorded session fields `normalized_power` and `total_timer_time`. You supply FTP separately. Some devices record power samples without saving NP. The calculator does not reconstruct it from those samples or use average power in its place.

## Training Stress Score and Intensity Factor

Intensity Factor (IF) is normalized power divided by FTP. Multiply the ride duration in hours by the square of IF and then by 100 to get the power-based Training Stress Score (TSS).

For a 90-minute ride at 200 W NP with a 250 W FTP, IF is `200 ÷ 250 = 0.8`. The ride earns `1.5 × 0.8² × 100 = 96` TSS, or 64 points per hour. One hour at FTP gives 100 TSS. Short, hard efforts can have an IF above 1. The calculation uses the unrounded ratio.

## Why can my score differ from my training app?

Normalized power gives more weight to hard efforts than a simple average does. The difference can be large on a hilly ride or during intervals. Check the FTP in effect on the ride date, pause handling and whether the app recalculates NP. Heart-rate and running scores use other methods. Two rides with the same TSS can have very different intensity patterns.

See the [TrainingPeaks formula](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/) for the calculation. Use the [cycling power zone calculator](/tools/cycling-power-zone-calculator/) to turn FTP into training ranges or [export FIT samples to CSV](/tools/fit-to-csv-converter/) to inspect recorded watts.
