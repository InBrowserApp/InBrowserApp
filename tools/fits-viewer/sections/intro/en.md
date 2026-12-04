## Open a FITS image

Choose **Open FITS file** or drop a `.fits`, `.fit`, or `.fts` file onto the viewer. FITS is a standard format for storing astronomical observations. A single file can contain several header/data units (HDUs), such as a science image, an uncertainty image, or a table. Choose **Try an example** to open an observation from the Hubble Space Telescope. Your own file stays in your browser. [Hubble NICMOS sample from NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Adjust the grayscale range

**Auto range** estimates black and white points from the 1st and 99th percentiles of the displayed pixels. For a wider range, choose **Full range**. Enter your own **Black point** and **White point** to bring out detail in a narrower range. These values use the pixel scale defined by `BSCALE` and `BZERO`, when present. **Linear** gives equal changes in pixel value equal steps in brightness. **Asinh** gives fainter structure more room while compressing brighter values.

## Inspect a FITS header or image cube

Choose an **HDU** to switch between the primary data and extensions. Open **FITS header** to find observation details and metadata such as `OBJECT`, `EXPTIME`, `BUNIT`, or WCS keywords. Use **Image plane** to move through a three-dimensional cube. Image previews support uncompressed two- and three-dimensional FITS image data. Large images are sampled to fit the preview. Table and tile-compressed HDUs can be inspected through their headers. [FITS format standard](https://fits.gsfc.nasa.gov/fits_standard.html)
