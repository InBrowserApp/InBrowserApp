## Fix playlist paths after moving your library

An M3U playlist lists file locations. Copying the playlist and media to another device can leave it pointing at a drive or folder that no longer exists. Open the playlist here, choose the separator used by the new player and check the changed paths before saving the UTF-8 `.m3u8` file. Keep the original until you have tested the new copy.

For example, a Windows playlist contains `D:\Audio\Field\Rain.flac`. Set the original folder to `D:\Audio`, the new folder to `/mnt/audio` and the separator to `/`. The new entry is `/mnt/audio/Field/Rain.flac`. An entry under `D:\AudioBooks` stays untouched because the folder name must match completely.

## Make an M3U playlist portable

To store the playlist in the top folder of the library, enter only the original folder. The example becomes `./Field/Rain.flac` with forward slashes. Save the playlist beside the `Field` folder. You can now move the entire folder tree together if the player resolves relative paths from the playlist location.

With both folder fields empty, the converter changes separators in all local paths. Switching slashes alone does not map a Windows drive letter to a Linux mount point. Folder matching is case-sensitive and treats both slash styles as separators. It does not resolve `..` or check whether files exist.

## What stays in the file?

The converter keeps comments, `#EXTINF` track information, blank lines, duplicates and entry order. URLs including `file://` addresses stay unchanged. HLS streaming manifests are excluded. No tracks are copied, played or fetched.

If an older M3U file uses a legacy character set, save it as UTF-8 with the [text encoding converter](/tools/text-encoding-converter/) first. To check the new layout, compare the result with relative paths from the [file list generator](/tools/file-list-generator/).
