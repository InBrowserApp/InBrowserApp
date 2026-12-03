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

type Input = { name: string; image: ReturnType<typeof parseFirmware> }

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const generation = useRef(0)
  const [records, setRecords] = useState("")
  const [pasting, setPasting] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const [input, setInput] = useState<Input>()
  const [revision, setRevision] = useState(0)

  function inspect(text: string, name = "") {
    generation.current++
    setBusy(false)
    setFailed(false)
    setInput({ name, image: parseFirmware(text) })
    setRevision(generation.current)
  }

  async function open(file: File) {
    const request = ++generation.current
    setBusy(true)
    setFailed(false)
    try {
      const text = await file.text()
      if (request !== generation.current) return
      inspect(text, file.name)
      setPasting(false)
    } catch {
      if (request !== generation.current) return
      setBusy(false)
      setFailed(true)
    }
  }

  function inspectPaste(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    inspect(records)
  }

  function clear() {
    generation.current++
    setBusy(false)
    setFailed(false)
    setInput(undefined)
    setRecords("")
    setPasting(false)
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-3">
        <FileDropPicker
          name={input?.name ?? ""}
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
              inspect(example)
            }}
          >
            {m.example}
          </Button>
          {(input || busy || failed) && (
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
              onChange={(event) => setRecords(event.target.value)}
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
        {failed && (
          <p className="text-sm text-destructive" role="alert">
            {m.readError}
          </p>
        )}
      </div>

      {input && (
        <FirmwareResults
          key={revision}
          image={input.image}
          filename={input.name}
          m={m}
          lang={lang}
        />
      )}
    </div>
  )
}
