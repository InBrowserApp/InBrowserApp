## Convert Blu-ray SUP or PGS to SRT with OCR

1. Open a standalone `.sup` or `.pgs` file exported from a Blu-ray subtitle track. The tool reads its images and timecodes on your device.
2. Choose the language shown in the images and select **Recognize text**. The browser loads the OCR engine and language data, then processes the images locally.
3. Use **Previous**, **Next**, or **Go to subtitle** to review each picture and correct the text. Select **Download SRT** to save the reviewed subtitles with the original timing.

## Why do PGS subtitles need text recognition?

PGS stores each subtitle as a bitmap. The image shows the words, but it has no character data for an SRT file. OCR reads the letters from each picture. Review spelling, punctuation, and line breaks, especially for stylized text, signs, and credits. You can type any subtitle yourself if OCR misses it. Running OCR again fills empty entries and keeps the text you already have.

## What happens to the subtitle timing?

The converter uses the source presentation and clear times and writes them in SRT at millisecond precision. For example, an image shown from `00:00:01,023` to `00:00:03,017` keeps that interval in the exported SRT. Captions with no text or no end time are skipped. SRT carries text and timestamps, so image positioning, colors, and type styles are lost.
