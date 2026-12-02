## Start a speech annotation

Choose **Open audio** to load a recording and start with an interval tier. Use the waveform and playback controls to find the part you want to label. Move the timeline cursor or enter its time in seconds for a precise boundary. When you already have an annotation, choose **Open TextGrid** and open its matching recording to see the labels alongside the waveform.

## Annotate intervals and points on separate tiers

Use an interval tier for a span with a start and end, such as a word or phoneme. Move the cursor inside an interval and choose **Split at cursor** to create a boundary. Edit the labels in the table. The merge button to the right of an interval joins it with the following one and keeps the earlier label when both contain text.

Use a point tier for an event at one instant, such as a release burst or the start of a turn. Choose **Add point at cursor**, then label the new row. Separate tiers let you mark the same recording at different levels, such as words, sounds, and events.

## Open and save annotations in Praat

The editor opens Praat’s long and short TextGrid text formats, including Unicode labels. Choose **Download TextGrid** to save the edited tiers and times as a text file that Praat can open. The TextGrid records the annotations. Keep the audio file alongside it to play the recording later. For tier types and the text format, see the [Praat TextGrid documentation](https://praat.org/manual/TextGrid.html).
