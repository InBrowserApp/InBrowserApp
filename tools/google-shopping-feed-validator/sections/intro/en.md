## Check your Google Shopping feed before upload

Open a Google Merchant Center product file or paste its contents. The checker reads tab-delimited text and Google RSS or Atom XML. You can also check CSV data before saving it as a tab-delimited file for Merchant Center. Choose **Try sample** to see how missing attributes and bad links appear. Your file is processed in your browser.

## Fix fields, prices, availability, and links

Each product needs its own `id` and basic attributes, including a title, description, product link, image link, price, and availability. Keep attribute names in English, with underscores in names such as `image_link`. The report identifies the spreadsheet row or XML item and shows the product ID when it is present.

Write prices like `19.99 USD`, with a decimal point and a three-letter currency code. Use `in_stock`, `out_of_stock`, `preorder`, or `backorder` for availability. Add `availability_date` for preorder and backorder items. Use complete HTTP or HTTPS links and encode spaces in URLs as `%20`.

## Check your corrected feed again

Edit the original file, then reopen it or paste the updated data and choose **Check feed**. For text files, row 1 is the header. For XML, item numbers count products in file order.

These checks review the feed's contents and link syntax. Merchant Center also compares the feed with the product pages and applies rules for your market, category, and account. See the [Google product data specification](https://support.google.com/merchants/answer/7052112?hl=en) for those requirements and additional attributes.
