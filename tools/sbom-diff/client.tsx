import {
  useId,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText, TriangleAlert } from "@workspace/ui/icons"
import { compareBoms } from "./compare"
import { examples } from "./example"
import type { Messages } from "./messages"
import { readBom, type Bom } from "./read"
import Results from "./results"

type Slot = { name: string } & (
  | { kind: "reading" | "invalid" }
  | { kind: "ready"; bom: Bom }
)

async function load(
  file: File,
  setSlot: Dispatch<SetStateAction<Slot | null>>
) {
  const reading: Slot = { name: file.name, kind: "reading" }
  setSlot(reading)
  let next: Slot
  try {
    next = { kind: "ready", name: file.name, bom: readBom(await file.text()) }
  } catch {
    next = { kind: "invalid", name: file.name }
  }
  setSlot((current) => (current === reading ? next : current))
}

function Picker({
  title,
  slot,
  m,
  lang,
  onFile,
}: {
  title: string
  slot: Slot | null
  m: Messages
  lang: string
  onFile: (file: File) => void
}) {
  const id = useId()
  return (
    <section aria-labelledby={id} className="grid min-w-0 content-start gap-2">
      <h2 id={id} className="text-sm font-semibold">
        {title}
      </h2>
      <FileDropPicker
        name={slot?.name ?? ""}
        compactName
        accept=".json,.xml"
        formats={m.formats}
        icon={FileText}
        labels={{
          chooseFile: m.choose,
          changeFile: m.change,
          dropHint: m.drop,
        }}
        onFile={onFile}
      />
      {slot?.kind === "reading" && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" /> {m.reading}
        </p>
      )}
      {slot?.kind === "invalid" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      )}
      {slot?.kind === "ready" && (
        <dl className="flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-muted-foreground">
          <div className="flex gap-2">
            <dt>{m.format}</dt>
            <dd className="font-medium text-foreground">
              <bdi>{slot.bom.format}</bdi>
            </dd>
          </div>
          <div className="flex gap-2">
            <dt>{m.components}</dt>
            <dd className="font-medium text-foreground tabular-nums">
              {new Intl.NumberFormat(lang).format(slot.bom.components.length)}
            </dd>
          </div>
        </dl>
      )}
    </section>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [before, setBefore] = useState<Slot | null>(null)
  const [after, setAfter] = useState<Slot | null>(null)
  const changes = useMemo(
    () =>
      before?.kind === "ready" && after?.kind === "ready"
        ? compareBoms(before.bom.components, after.bom.components)
        : null,
    [before, after]
  )

  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-xs text-muted-foreground">{m.privacy}</p>
        {!before && !after && (
          <Button
            variant="outline"
            className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-8"
            onClick={() => {
              setBefore({
                kind: "ready",
                name: "previous.cdx.json",
                bom: readBom(JSON.stringify(examples.before)),
              })
              setAfter({
                kind: "ready",
                name: "new.cdx.json",
                bom: readBom(JSON.stringify(examples.after)),
              })
            }}
          >
            {m.example}
          </Button>
        )}
      </div>
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2">
        <Picker
          title={m.before}
          slot={before}
          m={m}
          lang={lang}
          onFile={(file) => void load(file, setBefore)}
        />
        <Picker
          title={m.after}
          slot={after}
          m={m}
          lang={lang}
          onFile={(file) => void load(file, setAfter)}
        />
      </div>
      {changes && (
        <Results
          changes={changes}
          m={m}
          lang={lang}
          swap={() => {
            setBefore(after)
            setAfter(before)
          }}
        />
      )}
    </div>
  )
}
