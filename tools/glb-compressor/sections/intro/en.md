## Compress a GLB model in your browser

Open or drop a self-contained `.glb` file, choose which parts to compress, and select **Compress GLB**. Compare the original and compressed file sizes and download the smaller version. If the settings cannot make the file smaller, keep your original. Your model stays on your device.

**Compress geometry** uses Meshopt on eligible vertex and index data. This changes how the data is stored and keeps the original values, triangle count, materials, and animation data. A file that already uses geometry compression may have little room for further savings.

## Reduce the size of embedded textures

**Convert color textures to WebP** can reduce embedded PNG and JPEG color maps. Lower **Texture quality** for a smaller file, or set a **Maximum texture size** to reduce the longest side without changing its proportions. Large textures often account for much of the size of a detailed model.

WebP conversion can change image detail. Normal maps, other data textures, and alpha-masked color textures are kept in their existing formats. Compare the result at the distance and lighting you plan to use.

## Check viewer compatibility

The result shows which compression extensions were added. For glTF 2.0, the viewer needs to support the extensions used by that file, such as `EXT_meshopt_compression` or `EXT_texture_webp`. Open the download in the [GLB / glTF Viewer](/tools/gltf-viewer/) to check the model and its materials before sharing it.
