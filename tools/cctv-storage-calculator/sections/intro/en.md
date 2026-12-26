## How much hard drive space do your cameras need?

Use the average bitrate of the stream your NVR or DVR actually records, including audio if enabled. Resolution and frame rate alone cannot predict the bitrate. For cameras on the same schedule with different bitrates, add their rates and divide by the camera count.

Enter how many days you want to keep. If you already have a recorder, enter the space available for footage after formatting, RAID and any reserved space to see how long recordings will last before older clips are overwritten.

## Example with four cameras

Four cameras recording at 4 Mbps each produce 16 Mbps in total. Divide by eight to convert bits to bytes. At 2 MB per second for 86,400 seconds, one day uses **172.8 GB**. Drive capacities use decimal units here, so 1 TB equals 1,000 GB.

`GB/day = cameras × Mbps × hours × 3,600 ÷ 8,000`

For 30 days of continuous recording, allow **5.184 TB** before overhead. With 6 TB of usable space, divide 6,000 GB by 172.8 GB per day to get about **34.72 days**.

## What changes with motion recording?

If events cover a quarter of the day, enter 6 hours. The same cameras would use 1.296 TB in 30 days. Include the seconds recorded before and after each trigger. Check several busy days because movement, image noise at night and variable bitrate encoding can increase storage use.

Use [Media Info Viewer](/tools/media-info-viewer/) to check the bitrate of a sample recording or the [Video Bitrate Calculator](/tools/video-bitrate-calculator/) to estimate a single clip’s size.
