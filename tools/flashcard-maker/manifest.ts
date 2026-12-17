import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "layers",
  relatedTools: [
    "kana-flashcard-generator",
    "online-notepad",
    "pomodoro-timer",
    "list-randomizer",
  ],
  tags: [
    "flashcard maker",
    "online flashcards",
    "study cards",
    "vocabulary",
    "revision cards",
    "practice test",
    "active recall",
    "term and definition",
  ],
})
