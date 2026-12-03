import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Layers } from "@workspace/ui/icons"
import { BoardView } from "./board-view"
import { sampleFiles } from "./sample"
import type { Board, Issue } from "./open-board"
import type Messages from "./messages/en.json"

type Attempt =
  | { status: "idle" | "loading" }
  | { status: "error"; reason: "noLayers" | "failedOpen"; issues: Issue[] }

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [board, setBoard] = useState<
    (Board & { name: string; session: number }) | null
  >(null)
  const [attempt, setAttempt] = useState<Attempt>({ status: "idle" })
  const active = useRef<AbortController | null>(null)
  const session = useRef(0)

  useEffect(() => () => active.current?.abort(), [])

  async function open(files: File[], name: string) {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    setAttempt({ status: "loading" })

    try {
      const { openBoard } = await import("./open-board")
      const loaded = await openBoard(files, controller.signal)
      if (controller.signal.aborted) return
      if (loaded.layers.length) {
        setBoard({ ...loaded, name, session: ++session.current })
      } else {
        setAttempt({
          status: "error",
          reason: "noLayers",
          issues: loaded.issues,
        })
        return
      }
      setAttempt({ status: "idle" })
    } catch {
      if (!controller.signal.aborted)
        setAttempt({ status: "error", reason: "failedOpen", issues: [] })
    }
  }

  const issues = [
    ...(board?.issues ?? []),
    ...(attempt.status === "error" ? attempt.issues : []),
  ]

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FileDropPicker
        name={board?.name ?? ""}
        compactName
        accept=""
        formats="Gerber · Excellon · ZIP"
        icon={Layers}
        labels={m}
        onFiles={(files) =>
          void open(files, files.map(({ name }) => name).join(", "))
        }
        example={{
          label: m.example,
          onClick: () => void open(sampleFiles(), m.exampleName),
        }}
      />
      {attempt.status === "loading" && (
        <p
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner />
          {m.loading}
        </p>
      )}
      {attempt.status === "error" && (
        <p className="text-sm text-destructive" role="alert">
          {m[attempt.reason]}
          {board ? ` ${m.previousSet}` : ""}
        </p>
      )}
      {board && (
        <BoardView
          key={board.session}
          layers={board.layers}
          messages={m}
          lang={lang}
        />
      )}
      {issues.length > 0 && (
        <div
          className="rounded-lg border bg-muted/35 p-3 text-sm"
          role="status"
        >
          <p className="font-medium">{m.fileIssues}</p>
          <ul className="mt-1 list-inside list-disc space-y-1 text-muted-foreground">
            {issues.map(({ name, reason }, index) => (
              <li key={index}>
                <bdi className="wrap-anywhere">{name}</bdi> · {m[reason]}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
