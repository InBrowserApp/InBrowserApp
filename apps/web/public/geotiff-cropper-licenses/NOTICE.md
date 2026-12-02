# GeoTIFF Cropper third-party software

The raster export worker uses GDAL3.js 2.8.1 by Buğra Sarı and contributors, distributed under the [GNU Lesser General Public License, version 2.1 or later](GDAL3-LGPL.txt). The WebAssembly build includes GDAL 3.8.4 and its [upstream notices](GDAL-LICENSE.txt), along with the independently licensed libraries listed in the [GDAL3.js build documentation](https://github.com/bugra9/gdal3.js/tree/v2.8.1#license).

The [GDAL3.js 2.8.1 source](https://github.com/bugra9/gdal3.js/tree/v2.8.1) includes its Makefile, Emscripten configuration, required component versions, and build instructions. The InBrowser.App repository carries `patches/gdal3.js@2.8.1.patch`, which allows `blob:` URLs in the engine's asset locator. Its WebAssembly and data files are unchanged and stored as gzip assets.

The [InBrowser.App source](https://github.com/InBrowserApp/InBrowserApp) includes the application and worker code. To use a modified GDAL3.js build, use the upstream Makefile to rebuild the WebAssembly package, replace the GDAL3.js dependency with your build, and build InBrowser.App with its normal `pnpm install` and `pnpm build` commands. You may modify the LGPL components and reverse engineer the combined work to debug those modifications.
