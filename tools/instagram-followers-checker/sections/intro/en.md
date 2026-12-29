## How to see who doesn’t follow you back on Instagram

Open **Accounts Center** in Instagram. Under **Your information and permissions**, choose **Export your information**, create an export for your Instagram profile and select the option to export to your device. Select **Followers and following**, set the date range to **All time** and choose **JSON**. A shorter date range can omit older connections. Menu names can vary.

When your download is ready, open the ZIP here. You can also extract it and select `following.json` together with `followers_1.json` and every additional part such as `followers_2.json`. Look in `connections/followers_and_following`. Use files from one account and one export. A missing final part cannot be detected automatically.

## What do the three groups mean?

If you follow **alex** and **sam**, while **sam** and **lee** follow you, alex doesn’t follow you back, you don’t follow lee back and sam is mutual. The checker compares usernames without regard to case and counts duplicates once. Search within a group and copy the matching names, one per line.

## Can I tell who unfollowed me?

One export describes a single point in time. Someone missing from your followers may never have followed you. To check for changes, compare two dated lists with the [list comparer](../list-comparer/). A username change or deactivated account can also explain a difference.

The comparison runs in your browser. It reads only the relevant JSON files in the ZIP. It doesn’t sign in to Instagram, contact profiles or change who you follow. Treat downloaded archives and copied lists as private.
