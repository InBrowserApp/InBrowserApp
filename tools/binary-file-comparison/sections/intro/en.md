## How to compare two binary files

Select the two files and click **Compare files**. This works with archives, firmware images, exported data, and other files. The tool reads matching byte positions in chunks and counts every difference. Both files are read in your browser and stay on your device.

## Read offsets and hexadecimal bytes

The offset counts from zero at the start of each file. For example, `0x00000010` is offset 16, the seventeenth byte. If the same position has `7F` in the first file and `80` in the second, that is one differing byte position. The table shows up to the first 64 differences in order, and the total includes all differing positions.

## Compare files with different lengths

When one file is shorter, the table shows **End of file** at positions it doesn’t reach. If a 100-byte file is identical to the first 100 bytes of a 104-byte file, the first difference is at offset 100 and the total is four differences. The comparison uses matching offsets, so an inserted byte can shift the rest of a file and make many later positions differ.
