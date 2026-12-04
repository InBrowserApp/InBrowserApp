## Open a DDS or KTX2 texture

Choose **Open texture** or drop a `.dds` or `.ktx2` file onto the viewer. The toolbar shows the original dimensions in pixels and the texture encoding. Choose **Try an example** to see a texture with both transparent and semitransparent areas. Your file is processed locally in your browser.

## Check color and transparency

**Color** shows the base image with transparent areas over a checkerboard, which makes it easy to spot a background or unexpected edges on a game sprite or 3D asset. Choose **Alpha** to see the opacity values on their own. Black shows fully transparent pixels, white shows fully opaque pixels, and gray shows partial opacity. A texture with no transparency appears white in this view.

## Which DDS and KTX2 formats can I preview?

The viewer supports standard 2D DDS textures encoded as DXT1 (BC1), DXT3 (BC2), DXT5 (BC3), or uncompressed BGRA8. For KTX2 it supports Basis Universal ETC1S, Basis Universal UASTC, and RGBA8. DDS (DirectDraw Surface) is commonly used by games. KTX2 (Khronos Texture 2) is used for graphics assets, including textures distributed with glTF models.

The preview shows the full-resolution image level. Cubemaps, texture arrays, volume textures, and other encodings such as BC7 DDS and HDR KTX2 are outside the supported range. Viewing requires WebGL 2. Compressed DDS textures also require browser support for S3TC texture compression.
