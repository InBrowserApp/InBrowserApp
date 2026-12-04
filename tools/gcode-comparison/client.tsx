import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { cn } from "@workspace/ui/lib/utils"
import { compareGcode, type Metadata } from "./core/compare"
import { readGcode } from "./core/metadata"
import { example } from "./example"
import { Results } from "./results"
import type { Messages } from "./types"

type Source = { name: string; metadata: Metadata }

function useSource() {
  const revision = useRef(0)
  const [source, setSource] = useState<Source>()
  const [status, setStatus] = useState<"reading" | "invalid">()

  function replace(value: Source) {
    revision.current++
    setSource(value)
    setStatus(undefined)
  }

  async function open(file: File) {
    const request = ++revision.current
    setStatus("reading")
    try {
      const metadata = await readGcode(file)
      if (request !== revision.current) return
      if (metadata) replace({ name: file.name, metadata })
      else setStatus("invalid")
    } catch {
      if (request === revision.current) setStatus("invalid")
    }
  }

  return { source, status, replace, open }
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const before = useSource()
  const after = useSource()
  const [changesOnly, setChangesOnly] = useState(false)
  const rows =
    before.source &&
    after.source &&
    before.status !== "reading" &&
    after.status !== "reading"
      ? compareGcode(before.source.metadata, after.source.metadata)
      : undefined

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        {(
          [
            ["before", before],
            ["after", after],
          ] as const
        ).map(([side, state]) => (
          <fieldset
            key={side}
            className={cn(
              "grid min-w-0 content-start gap-2",
              state.source &&
                "[&_[data-slot=card-content]]:py-2 [&_button]:max-w-full [&_button]:whitespace-normal [&_button]:transition-colors"
            )}
          >
            <legend className="mb-2 text-sm font-semibold">{m[side]}</legend>
            <FileDropPicker
              compactName
              name={state.source?.name ?? ""}
              labels={m}
              accept=".gcode,.gco,.g,text/plain"
              formats=".gcode"
              onFile={(file) => void state.open(file)}
            />
            {state.status && (
              <p
                className={
                  state.status === "invalid"
                    ? "text-sm text-destructive"
                    : "text-sm text-muted-foreground"
                }
                role={state.status === "invalid" ? "alert" : "status"}
              >
                {m[state.status]}
              </p>
            )}
          </fieldset>
        ))}
      </div>
      {!before.source && !after.source && (
        <Button
          variant="outline"
          className="min-h-11 justify-self-start sm:min-h-0"
          onClick={() => {
            before.replace(example[0])
            after.replace(example[1])
          }}
        >
          {m.example}
        </Button>
      )}
      {rows && (
        <Results
          rows={rows}
          m={m}
          lang={lang}
          changesOnly={changesOnly}
          setChangesOnly={setChangesOnly}
        />
      )}
    </div>
  )
}
