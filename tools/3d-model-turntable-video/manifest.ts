import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "video",
  tags: [
    "3d model",
    "turntable",
    "360",
    "animation",
    "video",
    "orbit",
    "glb",
    "gltf",
    "stl",
    "obj",
    "3mf",
    "mp4",
    "webm",
  ],
  relatedTools: ["gltf-viewer", "stl-obj-to-glb-converter", "video-to-gif"],
})
