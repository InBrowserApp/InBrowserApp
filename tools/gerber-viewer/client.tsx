import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Layers } from "@workspace/ui/icons"
import { accept } from "./layers"
import { BoardView } from "./board-view"
import { sampleFiles } from "./sample"
import type { Board, Issue } from "./open-board"
import type Messages from "./messages/en.json"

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
  const [issues, setIssues] = useState<Issue[]>([])
  const [error, setError] = useState<"noLayers" | "failedOpen" | null>(null)
  const [loading, setLoading] = useState(false)
  const active = useRef<AbortController | null>(null)
  const session = useRef(0)

  useEffect(() => () => active.current?.abort(), [])

  async function open(files: File[], name: string) {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    setLoading(true)
    setIssues([])
    setError(null)

    try {
      const { openBoard } = await import("./open-board")
      const loaded = await openBoard(files, controller.signal)
      if (controller.signal.aborted) return
      if (loaded.layers.length) {
        setBoard({ ...loaded, name, session: ++session.current })
      } else {
        setIssues(loaded.issues)
        setError("noLayers")
      }
    } catch {
      if (!controller.signal.aborted) setError("failedOpen")
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FileDropPicker
        name={board?.name ?? ""}
        compactName
        accept={accept}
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
      {loading && (
        <p
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner />
          {m.loading}
        </p>
      )}
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {m[error]}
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
      {[...(board?.issues ?? []), ...issues].length > 0 && (
        <div
          className="rounded-lg border bg-muted/35 p-3 text-sm"
          role="status"
        >
          <p className="font-medium">{m.fileIssues}</p>
          <ul className="mt-1 list-inside list-disc space-y-1 text-muted-foreground">
            {[...(board?.issues ?? []), ...issues].map(
              ({ name, reason }, index) => (
                <li key={index}>
                  <bdi className="wrap-anywhere">{name}</bdi> · {m[reason]}
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
