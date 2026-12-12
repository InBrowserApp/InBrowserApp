import { useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, EyeOff } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { redact, type DocumentFields } from "./core/redact"
import type { Messages } from "./types"

const action = "h-auto min-h-11 whitespace-normal sm:min-h-9"
const pageSize = 50
export function Review({
  input,
  data,
  lang,
  messages: m,
}: {
  input: string
  data: DocumentFields
  lang: string
  messages: Messages
}) {
  const id = useId()
  const number = new Intl.NumberFormat(lang)
  const [query, setQuery] = useState("")
  const [visible, setVisible] = useState(pageSize)
  const suggestions = useMemo(
    () => new Set(data.fields.filter((f) => f.suggested).map((f) => f.name)),
    [data]
  )
  const [{ selected, revision }, setSelection] = useState({
    selected: suggestions,
    revision: 0,
  })
  function setSelected(next: Set<string>) {
    setSelection({ selected: next, revision: revision + 1 })
  }
  const sorted = useMemo(
    () =>
      [...data.fields].sort(
        (a, b) => Number(b.suggested) - Number(a.suggested)
      ),
    [data]
  )
  const result = useMemo(
    () => redact(input, data, selected),
    [input, data, selected]
  )
  const matching = query
    ? sorted.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))
    : sorted
  function toggle(name: string) {
    const next = new Set(selected)
    if (!next.delete(name)) next.add(name)
    setSelected(next)
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Card className="min-w-0">
        <CardContent className="grid min-w-0 gap-3">
          <h2 id={id} className="text-base font-semibold">
            {m.fields}
          </h2>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <Input
            type="search"
            value={query}
            placeholder={m.search}
            aria-label={m.search}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setQuery(e.currentTarget.value)
              setVisible(pageSize)
            }}
          />
          <div
            role="group"
            aria-labelledby={id}
            className="max-h-64 min-w-0 divide-y overflow-auto rounded-lg border sm:max-h-80"
          >
            {matching.slice(0, visible).map(({ name, count }) => (
              <label
                key={name}
                className="flex min-h-11 cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-muted/30"
              >
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-primary"
                  checked={selected.has(name)}
                  onChange={() => toggle(name)}
                />
                <bdi
                  dir="ltr"
                  className="min-w-0 font-mono wrap-anywhere whitespace-pre-wrap"
                >
                  {JSON.stringify(name)}
                </bdi>
                <span className="ms-auto text-muted-foreground tabular-nums">
                  {number.format(count)}
                </span>
              </label>
            ))}
            {matching.length === 0 && (
              <p className="p-3 text-sm text-muted-foreground">{m.noMatch}</p>
            )}
            {matching.length > visible && (
              <Button
                className={action + " w-full"}
                variant="ghost"
                onClick={() => setVisible(visible + pageSize)}
              >
                {m.more}
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.size > 0 && (
              <Button
                variant="outline"
                size="sm"
                className={action}
                onClick={() =>
                  setSelected(new Set([...selected, ...suggestions]))
                }
              >
                {m.suggested}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className={action}
              disabled={!selected.size}
              onClick={() => setSelected(new Set())}
            >
              {m.deselect}
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="min-w-0">
        <CardContent className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <EyeOff aria-hidden="true" className="size-4 shrink-0" />
              {m.output}
            </h2>
            {result.count > 0 && (
              <p role="status" className="text-sm">
                {m.count.replace("{count}", number.format(result.count))}
              </p>
            )}
          </div>
          {result.count ? (
            <>
              <Textarea
                dir="ltr"
                readOnly
                aria-label={m.output}
                value={result.text}
                className="h-72 resize-y bg-muted/20 font-mono leading-6 wrap-anywhere sm:h-80"
                spellCheck={false}
              />
              <p className="text-sm text-muted-foreground">{m.review}</p>
              <div className="flex flex-wrap gap-2">
                <ToolCopyButton
                  key={revision}
                  value={result.text}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.copyFailed}
                  className={action}
                  variant="default"
                />
                <Button
                  variant="outline"
                  className={action}
                  onClick={() =>
                    downloadBlob(
                      new Blob([result.text], {
                        type: "application/json;charset=utf-8",
                      }),
                      "redacted.json"
                    )
                  }
                >
                  <Download aria-hidden="true" />
                  {m.download}
                </Button>
              </div>
            </>
          ) : (
            <p
              role="status"
              className="grid min-h-24 place-items-center rounded-md border border-dashed bg-muted/20 p-4 text-center text-sm text-muted-foreground lg:h-80"
            >
              {m.empty}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
