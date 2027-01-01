## Why aren’t my YouTube chapters showing up?

[YouTube’s manual chapter rules](https://support.google.com/youtube/answer/9884579?hl=en) require a first timestamp of `00:00`, at least three timestamps in ascending order and a minimum of 10 seconds per chapter. Each timestamp needs a title. Even with correct timing, you may need access to advanced features on your channel.

Paste just the chapter list. Select a line number in the report to edit that line. The checker keeps your order so that a misplaced timestamp stays visible. Once the list passes, copy the formatted lines into the description in YouTube Studio and save. Manual chapters override automatic chapters.

## Check the last chapter

For a video lasting `01:00`, the following list works.

- `00:00 Introduction`
- `00:15 Camera settings`
- `00:50 Final shot`

The last chapter lasts exactly 10 seconds. A start at `00:51` would leave only nine. Enter the **final video duration** to check this gap. Without it, the checker can only compare consecutive timestamps.

## Adjust timestamps after editing

If you extend the introduction by five seconds, enter `+5`. The first chapter stays at `00:00` and the others move to `00:20` and `00:55`. Enter `01:05` as the new duration. If you [trim your video](/tools/video-trimmer/) in the middle, edit only the affected lines instead.

Use whole seconds, such as `1:02:03` for one hour, two minutes and three seconds. The checker works locally with your text. It cannot inspect the video or verify channel access. For Podcasting 2.0 JSON, use the [podcast chapter generator](/tools/podcast-chapter-generator/).
