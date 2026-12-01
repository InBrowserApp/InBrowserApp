import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Merge, Route, Scissors } from "@workspace/ui/icons"
import { readSource, type Source } from "./core/tracks"
import { examples } from "./example"
import { MergePanel } from "./merge-panel"
import { SplitPanel } from "./split-panel"
import type { ToolProps } from "./messages"

export type { Messages } from "./messages"

type Batch = {
  id: number
  sources: Source[]
  skipped: number
  example?: boolean
}

function Workspace({ batch, messages: m, lang }: ToolProps & { batch: Batch }) {
  const [sources, setSources] = useState(batch.sources)
  const [mode, setMode] = useState(sources.length > 1 ? "merge" : "split")
  function move(from: number, to: number) {
    setSources((current) => {
      const ordered = [...current]
      ordered.splice(to, 0, ordered.splice(from, 1)[0]!)
      return ordered
    })
  }
  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex flex-wrap gap-2">
        <Button
          className="h-auto min-h-11 whitespace-normal sm:min-h-0"
          variant={mode === "merge" ? "default" : "outline"}
          aria-pressed={mode === "merge"}
          onClick={() => setMode("merge")}
        >
          <Merge aria-hidden="true" />
          {m.merge}
        </Button>
        <Button
          className="h-auto min-h-11 whitespace-normal sm:min-h-0"
          variant={mode === "split" ? "default" : "outline"}
          aria-pressed={mode === "split"}
          onClick={() => setMode("split")}
        >
          <Scissors aria-hidden="true" />
          {m.split}
        </Button>
      </div>
      {mode === "merge" ? (
        <MergePanel messages={m} lang={lang} sources={sources} onMove={move} />
      ) : (
        <SplitPanel messages={m} lang={lang} sources={sources} />
      )}
    </div>
  )
}

export default function Client({ messages: m, lang }: ToolProps) {
  const current = useRef(0)
  const [batch, setBatch] = useState<Batch | "reading">()
  const ready = typeof batch === "object" ? batch : undefined
  const number = new Intl.NumberFormat(lang)

  async function open(files: File[]) {
    const id = ++current.current
    setBatch("reading")
    const sources: Source[] = []
    let skipped = 0
    for (const [index, file] of files.entries()) {
      try {
        const text = await file.text()
        if (id !== current.current) return
        sources.push(readSource(text, file.name, index))
      } catch {
        skipped++
      }
    }
    if (id === current.current) setBatch({ id, sources, skipped })
  }

  function openExample() {
    const id = ++current.current
    const sources = examples.map(({ text, name }, index) =>
      readSource(text, name, index)
    )
    setBatch({ id, sources, skipped: 0, example: true })
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={
          ready?.example
            ? m.exampleName
            : ready?.sources.length
              ? `${m.files} · ${number.format(ready.sources.length)}`
              : ""
        }
        accept=".gpx,application/gpx+xml"
        formats="GPX 1.1"
        icon={Route}
        labels={m}
        onFiles={(files) => void open(files)}
        example={{ label: m.example, onClick: openExample }}
      />
      {batch === "reading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {ready && ready.skipped > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.skipped} <bdi>{number.format(ready.skipped)}</bdi>
        </p>
      )}
      {ready &&
        (ready.sources.length ? (
          <Workspace key={ready.id} batch={ready} messages={m} lang={lang} />
        ) : (
          <p role="alert" className="text-sm text-muted-foreground">
            {m.noTracks}
          </p>
        ))}
    </div>
  )
}
