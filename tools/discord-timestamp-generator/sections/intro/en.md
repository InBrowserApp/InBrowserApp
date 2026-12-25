## How to add a timestamp to a Discord message

Choose the time zone of the event and enter the date and time there. Copy a tag and paste it directly into your message, without backticks. The preview uses your device’s time zone. Discord displays the same instant in each reader’s time zone and language, so the date can differ by a day.

## Which Discord timestamp format should I use?

For an event announcement, combine the full date and time with a countdown. For example, `<t:1767225600:F>` and `<t:1767225600:R>` both refer to January 1, 2026 at 00:00 UTC. The first shows the weekday, date and time. The second changes as the event approaches and shows elapsed time afterwards.

The [Discord timestamp styles](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) are case-sensitive. Use `t` or `T` for time, `d` or `D` for a date, `f` or `F` for a date with a month name and time, and `s` or `S` for a numeric date with time. The preview approximates Discord’s wording and rounding.

## Why does the time look wrong?

Discord uses whole Unix seconds. Pasting milliseconds adds three extra digits. Check an existing number with the [Unix timestamp converter](/tools/unix-timestamp-converter/). On a day when clocks go back, the same local time can occur twice. Select the intended UTC offset before copying. Use the [meeting time planner](/tools/meeting-time-planner/) to find a time that suits several cities.
