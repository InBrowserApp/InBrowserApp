## Check a DCP folder before delivery or ingest

Select **Choose DCP folder** and pick the folder that contains `ASSETMAP` or `ASSETMAP.xml`. The checker uses the AssetMap to match asset identifiers to paths, reads the packing lists (PKLs) and composition playlists (CPLs), and reports missing files or size mismatches. It reads the XML and the file sizes on your device.

Open a composition from the list to see its program title, runtime, reel count, and any audio languages declared in the CPL. The runtime uses each reel's edit rate and playable duration. If the playlist omits audio language information, the checker shows that it was not declared.

## How to view a CPL XML file on its own

Select **Open CPL XML** if someone sent just the composition playlist, or you only need to check the program information. Open the entire DCP folder to follow asset references and compare file sizes. Both SMPTE and Interop manifest styles are supported.

## Why might a supplemental DCP show missing assets?

A Version File (VF) can refer to picture, sound, or subtitle assets stored in its Original Version (OV). If the sender delivered a VF, confirm which OV it requires and check that both are available for ingest. For a standalone delivery, give the sender the missing path or asset ID so they can resend the relevant file.

The folder check covers manifest references, file presence, and available sizes. Hash validation, KDMs, and playback compatibility require a full DCP verifier or an ingest test.
