## How to apply CSS filters to an image

Adjust the sliders on the sample, or choose a still PNG, JPEG or WebP from your device. The image stays in your browser. Switch to the original to compare the effect, then copy the declaration into a CSS rule for your image. The original file stays unchanged.

For a more vivid product thumbnail, try `filter: contrast(110%) saturate(125%);`. To show a monochrome image until someone hovers over it, apply `filter: grayscale(100%);` to the image and `filter: none;` on hover. Keep important information visible without hovering on touchscreens.

## Why filter order matters

The browser applies functions from left to right. For example, `grayscale(100%) sepia(100%)` gives a warm brown tint. Reversing the order ends with a grayscale image. The generator uses the order shown in the controls and leaves out neutral settings. Reset returns `filter: none;`.

Brightness, contrast and saturation leave the image unchanged at 100%. Higher values increase the effect. Hue rotation shifts colors by an angle, while blur uses CSS pixels. Blurred edges can extend beyond the image. The preview clips them at the frame.

## What does a CSS filter affect?

A filter on a container also affects its text and children. Target the image itself to keep captions sharp. To blur the area behind a translucent panel, use `backdrop-filter` on the panel. CSS effects are reversible, so never use blur to hide private information.

To save adjusted pixels as a PNG, use the [Image Brightness and Contrast Adjuster](/tools/image-brightness-contrast/). To change the visible outline, try the [CSS Clip-Path Generator](/tools/css-clip-path-generator/).
