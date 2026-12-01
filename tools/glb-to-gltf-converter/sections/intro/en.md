## Convert a GLB to separate glTF files

Open a binary glTF 2.0 model with a `.glb` extension or try the textured sample. Choose **Download glTF ZIP** to save the readable `.gltf` file, its `.bin` buffer when present, and the extracted texture images. Unzip the package before opening the glTF in an editor or viewer. Keep the files and the texture folder together so the model can find its resources.

Separate glTF is useful when you want to inspect the scene JSON, replace a texture, or edit and version individual assets. The conversion keeps the original scene, materials, animation, and extension references. Binary geometry and compressed mesh data keep their original format. The work happens in your browser.

## Extract individual texture images

The **Extracted textures** section lists the images stored inside the GLB. Use **Download** next to an image to save it individually. The tool keeps the original image bytes and encoding, including common PNG and JPEG files and extension formats such as WebP or KTX2. A KTX2 image can be downloaded for a compatible editor even if the browser cannot display a thumbnail.

Textures stored as references to external files are listed separately. Keep those files in the original relative locations alongside the exported glTF. A model can also use plain material colors and contain no images.

## Open the exported glTF with its companions

Open the `.gltf` file and its `.bin` and textures together in the [GLB / glTF Viewer](../gltf-viewer/), or choose the extracted folder if it contains nested texture paths. For example, a GLB with embedded geometry and one PNG texture becomes a glTF document, a binary geometry buffer, and one texture file. Use the [glTF to GLB Converter](../gltf-to-glb-converter/) to package separate files back into a single GLB. [glTF 2.0 file format](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
