import { useId, useRef, useState, type ChangeEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight, FolderInput } from "@workspace/ui/icons"

import {
  example,
  formatOptions,
  formats,
  isBibliographyStyle,
  type InputFormat,
  type OutputFormat,
} from "./formats"
import type { Conversion } from "./core/convert"
import { OutputCard, editorClass, selectClass } from "./components/output-card"
import type { Messages, Result } from "./types"

type View =
  | { state: "converting" | "fileError" | "inputError" | "outputError" }
  | Result
  | null

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const revision = useRef(0)
  const [input, setInput] = useState("")
  const [source, setSource] = useState<InputFormat>("auto")
  const [target, setTarget] = useState<OutputFormat>("ris")
  const [view, setView] = useState<View>(null)

  const result = view?.state === "converted" ? view : null
  const styled = isBibliographyStyle(target)
  const busy = view?.state === "converting"
  const error =
    view && view.state !== "converted" && view.state !== "converting"
      ? m[view.state]
      : null
  const number = new Intl.NumberFormat(lang)
  const list = new Intl.ListFormat(lang)

  function invalidate() {
    setView(null)
    return ++revision.current
  }

  async function openFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ""
    if (!file) return
    const current = invalidate()
    try {
      const text = await file.text()
      if (revision.current !== current) return
      setInput(text)
      setSource("auto")
    } catch {
      if (revision.current === current) setView({ state: "fileError" })
    }
  }

  async function convert() {
    const current = ++revision.current
    setView({ state: "converting" })
    try {
      let conversion: Conversion
      if (styled) {
        const { styleReferences } = await import("./core/bibliography")
        if (revision.current !== current) return
        conversion = styleReferences(input, source, target)
      } else {
        const { convertReferences } = await import("./core/convert")
        if (revision.current !== current) return
        conversion = convertReferences(input, source, target)
      }
      if (conversion.state === "converted") {
        let file: Blob | null = null
        if (!styled) {
          file = new Blob([conversion.output], { type: formats[target].mime })
        } else if (conversion.bibliography?.count) {
          const document = `<!doctype html><meta charset="utf-8"><title>Bibliography</title>${conversion.bibliography.html}`
          file = new Blob([document], { type: "text/html;charset=utf-8" })
        }
        setView({ ...conversion, file })
      } else {
        setView(conversion)
      }
    } catch {
      if (revision.current === current) setView({ state: "outputError" })
    }
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader className="gap-2">
            <label htmlFor={`${id}-source`} className="text-sm font-medium">
              {m.input}
            </label>
            <select
              id={`${id}-source`}
              className={selectClass}
              value={source}
              onChange={(event) => {
                setSource(event.target.value as InputFormat)
                invalidate()
              }}
            >
              <option value="auto">{m.auto}</option>
              {formatOptions.map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </CardHeader>
          <CardContent className="grid flex-1 gap-3">
            <Textarea
              aria-label={m.paste}
              aria-invalid={view?.state === "inputError"}
              aria-describedby={error ? `${id}-error` : undefined}
              className={editorClass}
              dir="ltr"
              spellCheck={false}
              value={input}
              placeholder={m.paste}
              onChange={(event) => {
                setInput(event.target.value)
                invalidate()
              }}
            />
            {error && (
              <p
                id={`${id}-error`}
                role="alert"
                className="text-sm text-destructive"
              >
                {error}
              </p>
            )}
          </CardContent>
          <CardFooter className="flex-wrap gap-2 border-t">
            <input
              ref={picker}
              type="file"
              accept=".bib,.ris,.json,.txt,text/plain,application/json"
              hidden
              onChange={(event) => void openFile(event)}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => picker.current?.click()}
              >
                <FolderInput data-icon="inline-start" aria-hidden="true" />
                {m.open}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setInput(example)
                  setSource("auto")
                  invalidate()
                }}
              >
                {m.example}
              </Button>
            </div>
            <Button
              type="button"
              className="ms-auto max-sm:w-full"
              disabled={busy || !input.trim()}
              onClick={() => void convert()}
            >
              <ArrowLeftRight data-icon="inline-start" aria-hidden="true" />
              {busy ? m.converting : m.convert}
            </Button>
          </CardFooter>
        </Card>

        <OutputCard
          id={id}
          target={target}
          result={result}
          messages={m}
          number={number}
          onChange={(format) => {
            setTarget(format)
            invalidate()
          }}
        />
      </div>

      {result && (
        <Card aria-labelledby={`${id}-duplicates`}>
          <CardHeader>
            <h2 id={`${id}-duplicates`} className="font-heading font-semibold">
              {m.duplicates}
            </h2>
          </CardHeader>
          <CardContent className="text-sm">
            {result.duplicates.length ? (
              <ul className="divide-y">
                {result.duplicates.map(({ reason, entries, title }) => (
                  <li
                    key={`${reason}-${entries[0]}`}
                    className="grid gap-1 py-3 first:pt-0 last:pb-0"
                  >
                    {title && (
                      <p className="font-medium wrap-anywhere">
                        <bdi>{title}</bdi>
                      </p>
                    )}
                    <p className="text-muted-foreground">
                      {m.duplicateEntries.replace(
                        "{numbers}",
                        list.format(
                          entries.map((entry) => number.format(entry))
                        )
                      )}
                      {" · "}
                      {reason === "doi" ? m.byDoi : m.byMetadata}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">{m.noDuplicates}</p>
            )}
          </CardContent>
        </Card>
      )}
      <p className="text-sm leading-relaxed text-muted-foreground">
        {styled ? m.styleFidelity : m.fidelity}
      </p>
    </div>
  )
}
