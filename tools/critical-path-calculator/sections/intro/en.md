## How do I find the critical path of a project?

Enter one task per line in the order **task name, duration, predecessors**. Use a semicolon or a tab between fields. For example, `Build;3;Design,Review` means that Build takes three time units and can start only after both Design and Review finish. Paste spreadsheet rows without the header. Names must match exactly, but rows can be in any order.

Use one unit throughout, such as hours or working days. Enter 0 for a milestone. Times are offsets from the start of the project. A two-day task starting at 0 finishes at 2, when the next task can start. This calculation assumes resources are available and there are no calendar gaps or extra delays between tasks.

In the example, planning takes 2 days, design takes 4 and the build takes 3. The launch milestone adds no time. That path takes **9 days**. Writing and review together take 3 days and run alongside design, so adding every task duration would overstate the project length.

## What is the difference between total float and free float?

Total float is how long a task can slip without delaying project completion. Free float is how long it can slip without moving the earliest start of any immediate successor. All terminal tasks share the project finish as their deadline.

Writing finishes at 4 and review can start immediately. Writing has **1 day of total float** but no free float. A one-day delay moves review to day 5 and still lets the build start at 6. Writing and review share that spare day. Spending it twice would delay the launch.

## How does the critical path method handle a tie?

A forward pass takes the latest predecessor finish as each task’s early start and adds its duration. A backward pass takes the earliest successor late start as the late finish and subtracts the duration. The difference between late and early start is total float.

Change review from 1 day to 2. Both branches now finish at 6 and the project still takes 9 days. Use the path controls to inspect both routes. Shortening one branch alone leaves the other at the same length.
