## Make a Gantt chart from a spreadsheet

Arrange your sheet in three columns for task name, start date and end date. Add a fourth column for progress if you track it. Format both date columns as `YYYY-MM-DD`. Copy the rows without the header and paste them into **Tasks**. You can also type comma-separated rows. Put double quotes around a task name that contains a comma.

For example, `Design,2026-05-06,2026-05-12,80` draws a seven-day bar with 80% complete. In the sample plan, development starts on May 9, so design and development overlap for four days. The launch on May 21 takes one day because both dates are the same.

## Reading the timeline

Each row is one task. Time runs from left to right. The bar spans the scheduled dates, including the first and last days. A darker section shows completed work. Leave progress blank if it is unknown. Enter 0 for a task that has not started.

Tasks stay in the order you enter them. Weekends and holidays count toward the timeline. Use the [Business Days Calculator](/tools/business-days-calculator/) to check working time separately. Moving a date only changes that row. For schedules with dependencies, try a Gantt diagram in the [Mermaid Previewer](/tools/mermaid-previewer/).

## Sharing a project plan

Use PNG for slides or paste the copied image into a report. SVG stays sharp when resized for print. Both include the title, task names and dates. Check for sensitive details before sharing. The chart is generated locally in your browser.

For larger projects, split the plan into phases of up to 50 tasks and 366 calendar days each. You can prepare the rows in the [CSV Editor](/tools/csv-editor/).
