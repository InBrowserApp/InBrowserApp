## Check a Shopify product CSV before import

Open the CSV you plan to import or paste it into **Product CSV**. Choose **Add new products** or **Update existing products**. The checker points to the spreadsheet row and tells you what to change. Open **Try sample** to see examples of a duplicate variant and an invalid price. Your CSV is processed in your browser.

## Fix headers and group variant rows

New products need a `Title` column. Adding variants or updating products also requires `URL handle`. The checker recognizes common legacy headers such as `Handle` and `Variant Price`. Keep the headers from your Shopify export, separate columns with commas, and save the file in UTF-8.

Keep all rows for a product together with the same handle. Put the title on the first row and give each variant a different combination of option values. For example, a shirt can have one `Black` row and one `Blue` row under the same handle. Use a row with just the handle and product image details to add another image.

## Read the report and check again

Use the reported row number in your spreadsheet, counting the header as row 1. Fix errors first, then review warnings for issues that depend on your import settings. For example, change a price of `$19.99` to `19.99`. Save or paste the corrected CSV and run **Check CSV** again.

The checker can review the file itself. Store-specific settings, existing products and variants, and image availability are checked by Shopify during import. See the [Shopify product CSV format](https://help.shopify.com/en/manual/products/import-export/using-csv) for column definitions and a sample export.
