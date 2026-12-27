import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "users-round",
  relatedTools: [
    "tournament-bracket-scheduler",
    "random-team-generator",
    "tennis-scoreboard",
    "online-scoreboard",
  ],
  tags: [
    "rotating doubles",
    "doubles round robin generator",
    "pickleball rotation",
    "badminton doubles",
    "tennis doubles scheduler",
    "padel americano",
    "switch partners",
    "court assignments",
  ],
})
