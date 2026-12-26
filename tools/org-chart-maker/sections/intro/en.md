## Create an organizational chart from Excel or Google Sheets

Arrange three columns in this order — **name**, **manager** and **job title**. The title is optional. Copy the cells without the column headings and paste them over the example. The chart updates in your browser. You can also type comma-separated rows. The tool processes the names locally.

For example, start with `Alex,,Director`. The empty middle field puts Alex at the top. Add `Sam,Alex,Sales lead` on a new line, then `Kim,Sam,Account manager`. Kim reports to Sam, and Sam reports to Alex. If a CSV field contains a comma, enclose it in double quotes as in `"Lee, Sam",Alex,Sales`.

## Connect each person to a manager

Each manager needs a row of their own. Their name must match exactly, including capitalization. You can list managers after their teams. People who report to the same manager appear in input order.

If two people share a name, add a surname or an employee ID to distinguish them. Use the same label wherever that person appears as a manager. Leave one manager field empty. A chart with one top-level person cannot contain a reporting loop or show two managers for the same person.

## Choose PNG or SVG

Use PNG for a slide or message. SVG stays sharp when enlarged and works well for printing a wide chart. Switch to actual size to inspect small labels. Both formats include the entire chart, including branches outside the visible preview.

Use the [CSV Editor](/tools/csv-editor/) to prepare your roster. For a diagram with several reporting lines per person, use the [Mermaid Previewer](/tools/mermaid-previewer/).
