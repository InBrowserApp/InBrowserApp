## How to export YouTube subscriptions to an RSS reader

In Google Takeout, select YouTube and YouTube Music. In the list of included data, choose subscriptions. Create the export, download the archive and unzip it. Open `subscriptions.csv` here. The file and folder names can vary with your account language.

Use the original CSV with the channel ID, channel URL and channel title columns, in that order. The tool reads the extracted file locally. It does not sign in to your account, upload your list or request channel pages.

## Select channels and download OPML

All valid channels start selected. Search by name or channel ID and uncheck any channels you want to leave out. To export just a few, clear the search, deselect all matches and select the ones you want. The selection stays in place when you change the search.

Download the OPML file and use your feed reader’s import option. The feeds are grouped in a YouTube folder. Use the [OPML editor](../opml-editor/) to rename or reorganize them. If your reader takes individual feed URLs, copy the selected addresses, one per line.

## What happens to duplicates and missing channels?

Each unique channel ID creates one feed URL of the form `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. The converter keeps the first occurrence of each ID, uses the ID if the title is blank and skips rows without a valid ID. It does not check whether a channel is still available.

An OPML file lists subscriptions. It contains no videos and does not change your YouTube account. To work with videos you have watched, use [YouTube Watch History to CSV](../youtube-watch-history-to-csv/).
