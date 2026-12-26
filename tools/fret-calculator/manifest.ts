import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  secondaryCategories: ["3d-cad"],
  icon: "guitar",
  tags: [
    "fret calculator",
    "fret position",
    "fret spacing",
    "fret slot layout",
    "scale length",
    "guitar",
    "bass",
    "ukulele",
    "luthier",
    "fingerboard",
    "12th fret",
    "equal temperament",
  ],
  relatedGroups: ["instrument-building"],
  relatedTools: [
    "chromatic-tuner",
    "note-frequency-calculator",
    "guitar-scale-finder",
    "unit-converter",
  ],
})
