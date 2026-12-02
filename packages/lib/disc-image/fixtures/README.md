# Disc image fixtures

The fixtures contain synthetic files and no third-party disc content. The ISO
images were created with PyCdlib 1.22.0 and compressed for storage with gzip.

- `iso9660.iso.gz` has a plain ISO 9660 directory and two root files.
- `interleaved.iso.gz` is a synthetic ISO 9660 image with a file spread across
  two units separated by a gap.
- `joliet.iso.gz` has distinct ISO 9660 and Joliet names, including a Unicode
  filename.
- `rock-ridge.iso.gz` has 11 nested directories, relocated directory records
  and a name in a Rock Ridge continuation area.
- `udf.iso.gz` has a UDF 2.60 physical partition. The ISO 9660 root is empty.
- `joliet.isz.gz` contains the Joliet image in an independent ISZ 1.0 wrapper
  with zero, stored, zlib and bzip2 blocks. It uses the UltraISO bzip2 header
  convention documented by the libMirage ISZ reader.
- `multi-session.mdf.gz` and `multi-session.mds.gz` encode two synthetic ISO
  9660 sessions, with disc-absolute extents in the second session.
