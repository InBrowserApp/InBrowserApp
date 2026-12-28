## How to make a seamless texture from a photo

Choose a close-up of stone, sand, grass or paper with even lighting. Switch between **Original** and **Tiled** to compare a 3 × 3 repeat before and after blending. Look at the joins where four corners meet. Use **Single tile** to check the image you will download.

Start with 20% overlap. Increase it if a straight line still stands out. Reduce it if details appear doubled. The tool blends opposite edges horizontally and vertically, including transparency. It cannot align brick courses, remove a strong shadow or hide a distinctive object that repeats in every tile. [Crop the image](../image-cropper/) first to exclude those features.

## Why is the PNG smaller than my image?

The overlap uses part of the photo twice. For a **1000 × 600 px** photo at 20%, the left and right edges share a 200 px strip and the top and bottom share 120 px. The resulting tile is **800 × 480 px**. Each overlap is rounded to a whole pixel, with a minimum of three pixels.

## Using your repeating texture

The download contains a single PNG tile in every preview mode. For a web background, set `background-repeat: repeat` in CSS. In a 3D material, use repeat wrapping on both axes. For a grayscale height texture, the [normal map generator](../normal-map-generator/) can wrap the edges when computing surface detail.
