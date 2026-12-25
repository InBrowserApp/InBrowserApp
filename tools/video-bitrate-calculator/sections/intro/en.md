## What video bitrate fits a file size limit?

Choose **Video bitrate**, enter the duration and target size, then set the combined bitrate of all audio tracks. Copy the result in kbps into the average bitrate setting of your encoder. For a video without sound, enter 0 for audio.

For example, a 10-minute video has 600 seconds. A 150 MB target allows 2000 kbps in total. With 128 kbps audio, that leaves **1872 kbps** for video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

The calculator rounds the available video bitrate down to a whole kbps. A byte contains eight bits. The units here are decimal, so 1 MB equals 8000 kilobits, 1 GB equals 1000 MB and 1 Mbps equals 1000 kbps.

## Estimate file size before recording

Choose **File size** and enter the average video and audio bitrates. For one hour at 8 Mbps video and 128 kbps audio, the estimated size is **3657.6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657.6 MB`

Use average rates for variable bitrate video. A peak rate or resolution alone cannot predict the final size. Container metadata, subtitles and encoder variation can push an export over the limit. Leave some headroom and check the final file.

Use [Media Info Viewer](/tools/media-info-viewer/) to inspect an existing recording. To shrink a finished file, use [Video Compressor](/tools/video-compressor/).
