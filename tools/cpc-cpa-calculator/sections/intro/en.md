## How to calculate CPC and CPA

Enter ad spend, clicks and conversions in that order. Type one row or paste adjacent spreadsheet columns without headers or totals. For example, `120 240 8` means you spent 120 for 240 clicks and 8 actions. For cost per click alone, enter `120 240`.

- **Average CPC** is spend divided by clicks. Here, `120 ÷ 240 = 0.50` per click.
- **Average CPA** is spend divided by conversions. Here, `120 ÷ 8 = 15` per action. If the action is a first purchase, this measures ad spend per new customer. A signup or download measures a different outcome.
- **Click-based conversion rate** is conversions divided by clicks, expressed as a percentage. Here it is about 3.33%. Reports that use other interactions as the denominator may show a different rate.

## Combining campaigns with different volumes

Suppose a second campaign spent 60 for 60 clicks and no conversions. Enter `60 60 0` on the next line. Total spend is 180 for 300 clicks and 8 conversions. The combined CPC is **0.60** and CPA is **22.50**. Averaging the two CPCs would give 0.75, giving the smaller campaign too much weight.

Zero conversions leave that row’s CPA undefined. Its spend still counts in the total. Use a zero only for a measured zero. Some attribution models split credit across clicks, so fractional conversions are allowed. Several actions from one click can produce a rate above 100%.

Compare non-overlapping rows in one currency with the same conversion definition and attribution window. Copy the results into a spreadsheet as tab-separated columns. To compare impressions with clicks, use the [CTR calculator](../ctr-calculator/). To compare revenue with spend, use the [ROAS calculator](../roas-calculator/).
