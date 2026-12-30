## How to export your X posts to CSV

Request a copy of your data in the account settings on X (formerly Twitter). When the download is ready, extract the ZIP on your device and open the `data` folder. Choose `tweets.js` or the older `tweet.js`. If you also see files such as `tweets-part1.js`, select them together.

Preview up to ten posts and download the full CSV. Only the selected post files are read. The converter does not need your password, direct messages or media folder. It reads the JSON inside the archive assignment without executing the JavaScript.

## What does each row contain?

Each readable post becomes one row. The first columns show the UTC time, archived text, likes and reposts. For example, two files with 80 and 20 valid posts produce **100 rows** plus the header. Rows follow file selection order and then archive order. Repeated posts are kept.

The CSV also includes the post ID and link, language, reply details, hashtags and expanded web links when available. Counts reflect the export date. Short links in the text stay as archived. Media files and separate long-post files are excluded. Entries without a usable ID or text field are counted as omissions.

## How to keep long IDs in Excel

Import the UTF-8 file as comma-separated data. Set the post and reply ID columns to **Text** before loading. Opening the file directly can round long numbers. Fields that could start a spreadsheet formula may have a protective apostrophe.

Use the [CSV Editor](../csv-editor/) to filter the rows or [CSV Column Redactor](../csv-column-redactor/) to remove sensitive columns before sharing. Check the post text for personal details too.
