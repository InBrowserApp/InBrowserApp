## How often should you take a photo?

Choose **Shooting interval** and enter how long the event lasts, the desired video length and the playback frame rate. For a 30-second clip at 24 fps you need `30 × 24 = 720` photos. Over one hour, take one photo every `3600 / 720 = 5` seconds.

Set the interval from the start of one exposure to the start of the next. Allow time for the shutter, file writing and any noise reduction. If your camera only accepts whole seconds, try those settings in **Video length** to check the result.

## Count frames and plan shooting time

The first photo is taken at zero. A photo scheduled exactly at the end is excluded. For example, a 12-second window with a 5-second interval includes shots at 0, 5 and 10 seconds. Each photo contributes one frame. Divide the count by the frame rate to get the clip length.

For a target clip, the calculator rounds the required frame count up so the video is at least as long as requested. **Shooting duration** reserves one full interval per photo. With 720 photos at 5-second intervals, the last exposure starts at 59 minutes 55 seconds. The full window is 60 minutes.

## How much storage do you need?

Multiply the number of photos by their average file size. At 4 MB per photo, 720 photos require about 2.88 GB (1000 MB per GB). Allow extra space for variable file sizes. This estimate covers the source images only.

Use the [timecode calculator](/tools/timecode-calculator/) to convert frames to editing timecode or the [video speed changer](/tools/video-speed-changer/) to adjust an existing clip.
