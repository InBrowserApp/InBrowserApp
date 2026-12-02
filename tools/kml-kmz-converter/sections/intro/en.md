## Convert KML to KMZ

Open a `.kml` file and download it as a `.kmz` archive. The converter places the KML first in the archive and keeps its original filename and content. KMZ is useful when sharing Google Earth placemarks, routes, or overlays as a smaller file.

## Extract KML from a KMZ archive

Open a `.kmz` file and download the KML document. The converter initially selects the first KML document in the archive, as Google Earth does. This file is often named `doc.kml`. If the archive contains more than one KML document, choose the one you need. Download the full archive as ZIP to unpack its contents and use their original directory structure.

## Keep images, icons, and other supporting files

When making a KMZ, you can add the folder containing the KML and its supporting files. Their relative paths inside the archive are kept, so links such as `icons/pin.png` still point to the matching file. Files referenced by a web address keep their existing links. All packaging and extraction run on your device.
