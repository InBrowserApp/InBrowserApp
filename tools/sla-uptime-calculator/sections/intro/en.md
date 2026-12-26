## How much downtime does 99.9% uptime allow?

A service level agreement (SLA) might promise 99.9% availability. For a service running around the clock, that leaves 0.1% of the measurement period for outages. Over 30 days, the allowance is **43 minutes 12 seconds**. Over 31 days it rises to **44 minutes 38.4 seconds**. Use the day count in your agreement, including 366 days for a leap year.

## Check an incident against your target

Choose a preset or enter a percentage, then enter the number of days. To check actual uptime, add up the minutes the service was unavailable during that period. Count overlapping incidents only once. For example, 45 minutes of downtime in 30 days gives about 99.89583% uptime, **1 minute 48 seconds over** the limit for a 99.9% target.

- Allowed downtime in minutes = days × 1,440 × (1 − target percentage / 100).
- Actual uptime (%) = 100 × (1 − downtime in minutes / total minutes).

Use the [time calculator](../time-adder/) to add outage durations. Convert seconds to minutes by dividing by 60. Leave the downtime field blank to compare targets without reporting an incident.

## What counts as downtime?

This calculation assumes continuous 24/7 coverage. Check how your provider handles planned maintenance, partial outages and excluded periods. An agreement based on successful requests needs request counts instead. For a support deadline that only runs during office hours, use the [business hours calculator](../business-hours-calculator/).
