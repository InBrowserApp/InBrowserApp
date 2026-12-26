import { useMemo, useState, useId, useRef, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Download, Eraser, BookOpen } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { analyze, normalize, share, csv } from "./core/phrases"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function PhraseFrequencyCounter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState("")
  const [query, setQuery] = useState("")
  const [size, setSize] = useState(2)
  const [matchCase, setMatchCase] = useState(false)
  const supported = !ready || typeof Intl.Segmenter === "function"
  const data = useMemo(
    () => (supported ? analyze(text, size, lang, matchCase) : null),
    [supported, text, size, lang, matchCase]
  )
  if (!supported) return <p role="alert">{m.unsupported}</p>
  const headers = [m.phrase, m.count, m.share]
  const allRows = data?.rows ?? []
  const filter = normalize(query.trim(), lang, matchCase)
  const rows = filter
    ? allRows.filter((row) => row.phrase.includes(filter))
    : allRows
  const count = new Intl.NumberFormat(lang).format
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className={panel}>
        <div className={bar}>
          <label htmlFor={id} className="font-semibold">
            {m.input}{" "}
            <bdi
              aria-hidden="true"
              className="text-xs font-normal text-muted-foreground tabular-nums"
            >
              {count(text.length)} / {count(50000)}
            </bdi>
          </label>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setText(text ? "" : m.sample)
              setQuery("")
              if (!text) {
                setSize(2)
                setMatchCase(false)
              }
              first.current?.focus()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={first}
          value={text}
          spellCheck={false}
          placeholder={m.placeholder}
          className="field-sizing-fixed h-44 resize-y [unicode-bidi:plaintext] lg:h-60"
          aria-invalid={!data}
          aria-describedby={!data ? id + "limit" : undefined}
          onChange={(e) => {
            setText(e.target.value)
            if (!e.target.value) setQuery("")
          }}
        />
        {!data && (
          <p
            id={id + "limit"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m.limit}
          </p>
        )}
        <div className={bar}>
          <label className="flex items-center gap-2 text-sm">
            {m.size}
            <select
              className="h-10 rounded-lg border border-input bg-background px-2"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {count(n)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-10 items-center gap-2 text-sm">
            <Checkbox
              checked={matchCase}
              onCheckedChange={(v) => setMatchCase(v === true)}
            />
            {m.caseSensitive}
          </label>
        </div>
      </div>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.results}</h2>
          {data && rows.length > 0 && (
            <Button
              size="sm"
              className={button}
              onClick={() =>
                downloadBlob(csv(headers, rows, data.total), "phrases.csv")
              }
            >
              <Download />
              {m.download}
            </Button>
          )}
        </div>
        {data && data.total > 0 ? (
          <>
            <Input
              aria-label={m.filter}
              dir="auto"
              placeholder={m.filter}
              value={query}
              type="search"
              className="h-10"
              onChange={(e) => setQuery(e.target.value)}
            />
            <div
              role="status"
              className={bar + " text-sm text-muted-foreground"}
            >
              <span>
                {m.matches} <bdi>{count(rows.length)}</bdi>
              </span>
              <span>
                {m.total} <bdi>{count(data.total)}</bdi>
              </span>
            </div>
            {rows.length ? (
              <div className="max-h-80 overflow-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-muted text-start">
                    <tr>
                      {headers.map((label) => (
                        <th
                          key={label}
                          scope="col"
                          className="p-2 text-end font-medium first:text-start"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {rows.slice(0, 50).map((row) => (
                      <tr key={row.phrase}>
                        <td className="p-2">
                          <bdi>{row.phrase}</bdi>
                        </td>
                        <td className="p-2 text-end tabular-nums">
                          {count(row.count)}
                        </td>
                        <td className="p-2 text-end tabular-nums">
                          {count(share(row.count, data.total))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm">{m.none}</p>
            )}
            {rows.length > 50 && (
              <p className="text-xs text-muted-foreground">{m.preview}</p>
            )}
          </>
        ) : (
          <p
            role="status"
            className="grid min-h-32 place-items-center rounded-lg bg-muted/40 p-4 text-center text-sm text-muted-foreground lg:min-h-60"
          >
            {!data ? "—" : text.trim() ? m.short : m.empty}
          </p>
        )}
      </section>
    </fieldset>
  )
}
