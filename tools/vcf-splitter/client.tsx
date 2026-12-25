import { useId, useState, type FormEvent } from "react"
import { writeVcards } from "@workspace/vcard"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ContactRound, Scissors } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { normalizeDigits } from "@workspace/ui/lib/file-size-input"
import type { Request } from "./split"
import type { Reply } from "./worker"
import type english from "./messages/en.json"
export type Messages = typeof english
const pageSize = 20
function sample() {
  const contacts = [
    "Noa Patel",
    "Avery Chen",
    "Sam Rivera",
    "Alex Kim",
    "Jo Martin",
  ].map((fullName) => ({ fullName }))
  return new File([writeVcards(contacts)], "sample.vcf", { type: "text/vcard" })
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const task = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const [file, setFile] = useState<File | null>(null)
  const [input, setInput] = useState("1")
  const [state, setState] = useState<Reply | { kind: "busy" } | null>(null)
  const [shown, setShown] = useState(pageSize)
  const busy = state?.kind === "busy"
  const result = state?.kind === "ready" ? state : null
  const format = new Intl.NumberFormat(lang).format
  function reset() {
    task.cancel()
    setState(null)
    setShown(pageSize)
  }
  function choose(next: File) {
    reset()
    setFile(next)
  }
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!file || busy) return
    const normalized = normalizeDigits(input).replace(/[०-९๐-๙]/g, (d) =>
      String(d.charCodeAt(0) - (d >= "๐" ? 0xe50 : 0x966))
    )
    const size = /^\d+$/.test(normalized) ? Number(normalized) : 0
    if (!Number.isSafeInteger(size) || size < 1) {
      setState({ kind: "invalidSize" })
      return
    }
    setState({ kind: "busy" })
    task.run({ file, size }, setState, () => setState({ kind: "failed" }))
  }
  const error =
    state && state.kind !== "busy" && state.kind !== "ready"
      ? state.kind === "tooMany"
        ? m.tooMany.replace("{min}", format(state.min))
        : m[state.kind]
      : null
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <FileDropPicker
          name={file?.name ?? ""}
          formats=".vcf, .vcard"
          accept=".vcf,.vcard,text/vcard,text/x-vcard"
          icon={ContactRound}
          labels={{
            chooseFile: m.choose,
            changeFile: m.replace,
            dropHint: m.drop,
            privacy: m.hint,
          }}
          onFile={choose}
          example={{ label: m.example, onClick: () => choose(sample()) }}
        />
        <form
          className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
          onSubmit={submit}
        >
          <Label htmlFor={id}>{m.size}</Label>
          <Input
            className="h-11 md:text-base"
            id={id}
            dir="ltr"
            inputMode="numeric"
            value={input}
            aria-invalid={
              state?.kind === "invalidSize" || state?.kind === "tooMany"
            }
            aria-describedby={id + "help" + (error ? " " + id + "error" : "")}
            onChange={(e) => {
              reset()
              setInput(e.target.value)
            }}
          />
          <p className="text-sm text-muted-foreground" id={id + "help"}>
            {m.help}
          </p>
          {error && (
            <p
              className="text-sm text-destructive"
              role="alert"
              id={id + "error"}
            >
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              type="submit"
              className="h-auto min-h-11 max-w-full whitespace-normal"
              disabled={!file || busy}
            >
              {busy ? <Spinner /> : <Scissors />}
              {busy ? m.busy : m.split}
            </Button>
            {busy && (
              <Button type="button" variant="outline" onClick={reset}>
                {m.cancel}
              </Button>
            )}
          </div>
        </form>
      </div>
      {result && (
        <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <dl role="status" className="flex flex-wrap gap-5">
              {(
                [
                  [m.contacts, result.total],
                  [m.files, result.files.length],
                ] as const
              ).map(([label, n]) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-xl font-semibold">{format(n)}</dd>
                </div>
              ))}
            </dl>
            <DocumentDownload
              file={result.zip}
              filename="contacts.zip"
              label={m.download}
              focusOnReady
            />
          </div>
          <ul className="divide-y border-t">
            {result.files.slice(0, shown).map((part, i) => {
              const first = i * result.size + 1
              const last = Math.min(first + result.size - 1, result.total)
              const label =
                first === last
                  ? m.single.replace("{number}", format(first))
                  : m.range
                      .replace("{first}", format(first))
                      .replace("{last}", format(last))
              return (
                <li
                  key={part.name}
                  className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm"
                >
                  <span>{label}</span>
                  <DocumentDownload
                    file={part}
                    filename={part.name}
                    label={part.name}
                    variant="outline"
                    accessibleLabel={label + " · " + part.name}
                  />
                </li>
              )
            })}
          </ul>
          {result.files.length > shown && (
            <Button
              variant="outline"
              onClick={() => setShown(shown + pageSize)}
            >
              {m.more}
            </Button>
          )}
        </section>
      )}
    </div>
  )
}
