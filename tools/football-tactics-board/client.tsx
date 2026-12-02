import { TacticsEditor } from "@workspace/ui/components/tool/tactics-editor"
import type { Messages } from "./messages"
import { footballExample, footballPitch } from "./pitch"

export default function FootballTacticsBoard({
  messages,
}: {
  messages: Messages
}) {
  return (
    <TacticsEditor
      messages={messages}
      surface={footballPitch}
      initial={footballExample}
      filename="football-tactics-board.png"
    />
  )
}
