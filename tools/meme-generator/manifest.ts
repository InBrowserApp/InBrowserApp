import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "captions",
  relatedTools: [
    "image-annotator",
    "image-cropper",
    "image-resizer",
    "image-watermark",
  ],
  tags: [
    "meme generator",
    "meme maker",
    "make a meme",
    "caption a photo",
    "top text",
    "bottom text",
    "outlined text",
    "image captions",
    "no watermark",
  ],
})
