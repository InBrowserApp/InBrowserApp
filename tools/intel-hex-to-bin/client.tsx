import { useId, useRef, useState, type FormEvent } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Clipboard, Cpu } from "@workspace/ui/icons"
import { FirmwareResults } from "./results"
import { parseFirmware } from "./core/parse"
import type { Messages } from "./types"

const example = `:020000040800F2
:080000001020304050607080B8
:080010000102030405060708C4
:00000001FF`

type Source = { name?: string; records?: string }
type Inspection = Source & {
  image: ReturnType<typeof parseFirmware>
  revision: number
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const generation = useRef(0)
  const [draft, setDraft] = useState<string>()
  const [pasting, setPasting] = useState(false)
  const [fileState, setFileState] = useState<"reading" | "failed">()
  const [input, setInput] = useState<Inspection>()
  const submittedRecords = input?.records ?? ""
  const records = draft ?? submittedRecords
  const busy = fileState === "reading"
  let exportPause: string | undefined
  if (busy) exportPause = m.opening
  else if (records !== submittedRecords)
    exportPause = pasting ? m.inspect : m.paste

  function inspect(text: string, source: Source = {}) {
    const revision = ++generation.current
    setFileState(undefined)
    setDraft(undefined)
    setInput({ ...source, revision, image: parseFirmware(text) })
  }

  async function open(file: File) {
    const request = ++generation.current
    setFileState("reading")
    try {
      const text = await file.text()
      if (request !== generation.current) return
      inspect(text, { name: file.name })
      setPasting(false)
    } catch {
      if (request !== generation.current) return
      setFileState("failed")
    }
  }

  function inspectPaste(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    inspect(records, { records })
  }

  function clear() {
    generation.current++
    setFileState(undefined)
    setInput(undefined)
    setDraft(undefined)
    setPasting(false)
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-3">
        <FileDropPicker
          name={input?.records === undefined ? (input?.name ?? "") : m.records}
          compactName
          accept=".hex,.ihex,.ihx,.srec,.s19,.s28,.s37,.mot,.s,.txt"
          formats={m.formats}
          icon={Cpu}
          labels={{
            chooseFile: m.openFile,
            changeFile: m.openFile,
            dropHint: m.dropFile,
          }}
          onFile={(file) => void open(file)}
        />
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            aria-expanded={pasting}
            aria-controls={pasting ? `${id}-paste` : undefined}
            onClick={() => setPasting(!pasting)}
          >
            <Clipboard aria-hidden="true" />
            {m.paste}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setPasting(false)
              inspect(example, { name: "firmware.hex" })
            }}
          >
            {m.example}
          </Button>
          {(input || fileState || records) && (
            <Button type="button" variant="ghost" onClick={clear}>
              {m.clear}
            </Button>
          )}
        </div>

        {pasting && (
          <form
            id={`${id}-paste`}
            className="grid gap-2 rounded-xl border p-4"
            onSubmit={inspectPaste}
          >
            <label htmlFor={id} className="text-sm font-medium">
              {m.records}
            </label>
            <Textarea
              id={id}
              dir="ltr"
              className="min-h-28 font-mono"
              value={records}
              onChange={(event) => setDraft(event.target.value)}
            />
            <Button
              type="submit"
              className="justify-self-start"
              disabled={!records.trim()}
            >
              {m.inspect}
            </Button>
          </form>
        )}

        {busy && (
          <p className="text-sm text-muted-foreground" role="status">
            {m.opening}
          </p>
        )}
        {fileState === "failed" && (
          <p className="text-sm text-destructive" role="alert">
            {m.readError}
          </p>
        )}
      </div>

      {input && (
        <FirmwareResults
          key={input.revision}
          image={input.image}
          filename={input.name ?? ""}
          exportPause={exportPause}
          m={m}
          lang={lang}
        />
      )}
    </div>
  )
}
