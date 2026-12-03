## Make a clip list for post-production

Choose a CMX 3600 EDL or a Final Cut Pro FCPXML file. For an EDL, select the frame rate of the project that exported it. Check the preview and any skipped entries, then select **Download CSV** to share the clip list with color, sound, or production. The file is processed in your browser.

## Read the in and out points

Source in and out tell you which part of the media is used. Timeline in and out tell you where it appears in the edit. The out point is the boundary after the last frame. Duration is measured on the timeline. The CSV retains EDL timecodes and reel names. For FCPXML it shows frame timecodes where the declared rate and time align, and preserves the exact time values in seconds in separate columns.

## Which edits are included?

CMX 3600 event rows keep their edit codes. Final Cut Pro projects with direct media clips, including clips connected to supported media clips or gaps, are supported. Compound, multicam, synchronized, and retimed clips appear in the skipped entries when the tool cannot resolve their media and timing. For an FCPXML bundle, open the XML file inside the bundle. Use the clip list to review a handoff alongside the original project.

[Adobe’s EDL export guide](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Apple’s FCPXML timing reference](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
