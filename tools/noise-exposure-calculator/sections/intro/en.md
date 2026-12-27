## How much noise exposure adds up to 100%?

Four hours at **85 dBA** contribute **50%** of the recommended daily dose. One hour at **91 dBA** adds another **50%**. Together those five hours reach **100%**, equivalent to **85 dBA over eight hours** under the NIOSH 3 dB rule.

Enter the representative A-weighted sound level and time for each successive task. For 90 minutes, enter 1 hour and 30 minutes. Leave an unused time field blank. Add up to 20 periods totaling at most 24 hours. If machines run together, use the combined level at the worker’s position for that period. The [decibel calculator](../decibel-calculator/) can combine independent simultaneous sources.

## How the daily noise dose is calculated

The [NIOSH recommended exposure limit](https://www.cdc.gov/niosh/noise/about/index.html) is 85 dBA over eight hours. Each increase of 3 dB halves the time that contributes the same dose. For example, two hours at 88 dBA contribute as much as four hours at 85 dBA.

For a level L in dBA, the reference time in hours is `T = 8 × 2^((85 − L) / 3)`. Divide each duration in hours by its reference time and add the fractions to get D. Daily dose is `100 × D` percent. The eight-hour time-weighted average in dBA is `85 + 3 × log₂(D)`. Only displayed results are rounded.

## Which measurements should I use?

Use calibrated measurements at the ear position. The [NIOSH dosimeter settings](https://www.cdc.gov/niosh/noise/prevent/understand.html) specify an 80 dBA threshold. Omit steady periods below 80 dBA. For fluctuating noise, especially across that threshold, use a personal dosimeter. A single spot reading can miss loud intervals.

This estimate covers only the periods entered. It cannot assess impulse noise, account for hearing protector fit or certify compliance with workplace regulations. A dose below 100% does not guarantee protection against hearing loss. Other standards may use a different threshold or exchange rate.
