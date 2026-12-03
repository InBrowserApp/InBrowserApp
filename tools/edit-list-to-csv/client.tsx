import { useId, useMemo, useRef, useState } from "react"
import { FRAME_RATES } from "@workspace/timecode"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import { Table2 } from "@workspace/ui/icons"
import { edlClipList, readEdl } from "./core/edl"
import { parseFcpXml } from "./core/fcpxml"
import { exampleEdl } from "./example"
import { ClipListPreview } from "./preview"
import type { ClipList } from "./types"
import type english from "./messages/en.json"

type Source = { name: string } & (
  | { kind: "reading" | "error" }
  | { kind: "edl"; data: ReturnType<typeof readEdl> }
  | { kind: "fcpxml"; data: ClipList }
)

const rates = FRAME_RATES.filter((rate) => rate.drop === 0)

function decode(bytes: ArrayBuffer) {
  const bom = new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 2))
  const encoding =
    bom[0] === 0xff && bom[1] === 0xfe
      ? "utf-16le"
      : bom[0] === 0xfe && bom[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  return new TextDecoder(encoding, { fatal: true }).decode(bytes).trim()
}

export default function EditListToCsv({
  messages: m,
  language,
}: {
  messages: typeof english
  language: string
}) {
  const id = useId()
  const serial = useRef(0)
  const [source, setSource] = useState<Source>()
  const [selectedRate, setSelectedRate] = useState("")
  const rate = rates.find((rate) => rate.id === selectedRate)
  const invalidRate =
    source?.kind === "edl" &&
    rate &&
    source.data.needsDropRate &&
    rate.fps !== "29.97" &&
    rate.fps !== "59.94"
  const result = useMemo(() => {
    if (source?.kind === "fcpxml") return source.data
    if (source?.kind === "edl" && rate && !invalidRate)
      return edlClipList(source.data, rate)
    return undefined
  }, [source, rate, invalidRate])

  async function openFile(file: File) {
    const request = ++serial.current
    const name = file.name
    setSelectedRate("")
    setSource({ name, kind: "reading" })
    try {
      const bytes = await file.arrayBuffer()
      if (request !== serial.current) return
      const text = decode(bytes)
      if (text.startsWith("<")) {
        setSource({ name, kind: "fcpxml", data: parseFcpXml(text) })
      } else {
        const data = readEdl(text)
        setSource(
          data.events.length
            ? { name, kind: "edl", data }
            : { name, kind: "error" }
        )
      }
    } catch {
      if (request === serial.current) setSource({ name, kind: "error" })
    }
  }

  function loadExample() {
    serial.current++
    setSelectedRate("24")
    setSource({
      name: "studio-interview.edl",
      kind: "edl",
      data: readEdl(exampleEdl),
    })
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        accept=".edl,.fcpxml,.xml,text/xml,application/xml,text/plain"
        formats="CMX 3600 EDL · FCPXML"
        icon={Table2}
        labels={m}
        example={{ label: m.example, onClick: loadExample }}
        onFile={(file) => void openFile(file)}
      />
      {source?.kind === "reading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {source?.kind === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m.invalidFile}</AlertDescription>
        </Alert>
      )}
      {source?.kind === "edl" && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <Field className="max-w-xs">
              <FieldLabel htmlFor={id}>{m.frameRate}</FieldLabel>
              <select
                className="min-h-11 rounded-lg border border-input bg-card px-3 text-sm"
                id={id}
                aria-describedby={id + "-hint"}
                value={selectedRate}
                onChange={(event) => setSelectedRate(event.currentTarget.value)}
              >
                <option value="">{m.chooseRate}</option>
                {rates.map(({ id, fps }) => (
                  <option key={id} value={id}>
                    {fps} fps
                  </option>
                ))}
              </select>
              <p id={id + "-hint"} className="text-sm text-muted-foreground">
                {m.frameRateHint}
              </p>
            </Field>
            {invalidRate && (
              <Alert variant="destructive">
                <AlertDescription>{m.invalidRate}</AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      {result && (
        <ClipListPreview
          data={result}
          name={source!.name}
          messages={m}
          language={language}
        />
      )}
    </div>
  )
}
