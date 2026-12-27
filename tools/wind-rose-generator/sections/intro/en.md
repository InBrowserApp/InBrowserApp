## How do I make a wind rose from a spreadsheet?

Paste one observation per line with the wind direction first and speed second. A row such as `270;4` means wind from the west at 4 in the chosen speed unit. Both 0° and 360° mean north. If your records give the direction the wind blows toward, add 180° and subtract 360° if the result is 360° or more.

Choose the unit used in your data and enter the thresholds in that unit. Changing the label does not convert the numbers. Use evenly spaced observations if you want the percentages to represent time. Each row has the same weight, so periods with more frequent readings have more influence.

## How do I read the direction and speed bands?

Each branch points toward the direction the wind came from. Its length shows how often the wind came from that sector. The colored segments split that length by wind speed, with the lowest speeds closest to the center. Use the spacing between rings to read percentages.

With eight sectors, north spans 337.5° through 360° and 0° up to but excluding 22.5°. Exactly 22.5° goes to northeast. With sixteen sectors each covers 22.5° and the first boundary clockwise from north is 11.25°.

## How do calm readings affect the percentages?

In the example, speeds below 1 m/s count as calm. The first band starts at 1 m/s, the second at 3 m/s and the third at 6 m/s. These are adjustable example thresholds. A reading exactly on a threshold goes into the band that starts there. If the calm threshold is zero, only zero speed counts as calm. Write `;0` for a calm reading with no direction.

With eight sectors, five of the 20 readings come from the west, so the west branch reaches 25%. Two calm readings account for 10%. The branches together represent the other 90%. Download the CSV to check the counts in each speed band and the frequency of each direction.
