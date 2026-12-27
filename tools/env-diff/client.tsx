import { useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight, FileText } from "@workspace/ui/icons"
import { compare, parse, readFile, type Configuration } from "./core/diff"
import type english from "./messages/en.json"

export type Messages = typeof english
type Side = "a" | "b"
type Pair = Record<Side, Configuration>
const empty: Pair = { a: {}, b: {} }
const groups = ["onlyA", "onlyB", "changed"] as const
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function EnvDiff({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  // Disable native paste until the handler can prevent raw config from appearing.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [pair, setPair] = useState(empty)
  const pending = useRef<Partial<Record<Side, File>>>({})
  const n = new Intl.NumberFormat(lang).format
  const a = pair.a.values,
    b = pair.b.values
  const diff = a && b ? compare(a, b) : null
  const same = diff && m.same + " · " + n(diff.same)
  const sections = diff
    ? groups.map((key) => ({
        key,
        count: n(diff[key].length),
        names: diff[key].join("\n"),
      }))
    : []
  const report = [
    ...sections.map(({ key, count, names }) =>
      [m[key] + " · " + count, names].filter(Boolean).join("\n")
    ),
    same,
  ].join("\n\n")

  function replace(next: Pair) {
    pending.current = {}
    setPair(next)
  }
  function update(side: Side, config: Configuration) {
    delete pending.current[side]
    setPair((prev) => ({ ...prev, [side]: config }))
  }
  async function load(side: Side, file: File) {
    update(side, {})
    pending.current[side] = file
    const config = await readFile(file)
    if (pending.current[side] === file) update(side, config)
  }
  function receive(side: Side, data: DataTransfer) {
    const file = data.files[0]
    if (file) void load(side, file)
    else if (data.types.includes("text/plain"))
      update(side, parse(data.getData("text/plain")))
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {(["a", "b"] as const).map((side) => {
          const { values, issue, line, warnings } = pair[side]
          return (
            <section
              key={side}
              className="flex min-w-0 flex-col gap-3 rounded-xl border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">{m[side]}</h2>
                <label className="relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-medium focus-within:ring-2 hover:bg-muted">
                  <FileText className="size-4 shrink-0" aria-hidden />
                  {m.choose}
                  <input
                    className="sr-only"
                    type="file"
                    disabled={!ready}
                    aria-label={m.choose + " · " + m[side]}
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      e.target.value = ""
                      if (file) void load(side, file)
                    }}
                  />
                </label>
              </div>
              <Textarea
                disabled={!ready}
                className="min-h-20 resize-none border-dashed bg-muted/30 px-3 py-6 text-center"
                spellCheck={false}
                autoComplete="off"
                aria-label={m.paste + " · " + m[side]}
                placeholder={values ? m.loaded : m.paste}
                value=""
                onChange={() => {}}
                onPaste={(e) => {
                  e.preventDefault()
                  receive(side, e.clipboardData)
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  receive(side, e.dataTransfer)
                }}
              />
              <div role="status" className="text-sm empty:hidden">
                {values && (
                  <p className="font-medium">
                    {m.count} · {n(Object.keys(values).length)}
                  </p>
                )}
                {issue && (
                  <p className="text-destructive">
                    {m[issue].replace("{line}", n(line ?? 0))}
                  </p>
                )}
                {warnings &&
                  (["duplicate", "smartQuote"] as const).map((type) => {
                    const lines = warnings[type]
                    if (!lines.length) return null
                    return (
                      <p
                        key={type}
                        className="text-amber-700 dark:text-amber-300"
                      >
                        {lines
                          .slice(0, 3)
                          .map((line) => m[type].replace("{line}", n(line)))
                          .join(" ")}
                        {lines.length > 3 && (
                          <>
                            {" "}
                            <bdi dir="ltr">+{n(lines.length - 3)}</bdi>
                          </>
                        )}
                      </p>
                    )
                  })}
              </div>
            </section>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <p className="me-auto text-sm text-muted-foreground">{m.limit}</p>
        {pair === empty ? (
          <Button
            variant="outline"
            className={action}
            onClick={() =>
              replace({
                a: parse("PORT=3000\nLOG_LEVEL=info\nTZ=UTC"),
                b: parse("PORT=8080\nDEBUG=false\nTZ=UTC"),
              })
            }
          >
            {m.sample}
          </Button>
        ) : (
          <>
            <Button
              variant="outline"
              className={action}
              disabled={!diff}
              onClick={() => replace({ a: pair.b, b: pair.a })}
            >
              <ArrowLeftRight aria-hidden />
              {m.swap}
            </Button>
            <Button
              variant="outline"
              className={action}
              onClick={() => replace(empty)}
            >
              {m.clear}
            </Button>
          </>
        )}
      </div>
      {diff && (
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-muted/30 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {sections.map(({ key, count, names }) => (
              <div key={key}>
                <h2 className="font-semibold">
                  <bdi>{m[key]}</bdi> · {count}
                </h2>
                {names && (
                  <pre
                    dir="ltr"
                    className="mt-2 max-h-64 overflow-auto text-sm whitespace-pre-wrap"
                  >
                    {names}
                  </pre>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t pt-3">
            <p role="status" className="me-auto text-sm">
              {sections.every(({ names }) => !names) && m.identical + " "}
              {same}
            </p>
            <ToolCopyButton
              key={report}
              value={report}
              variant="default"
              size="default"
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
        </section>
      )}
    </div>
  )
}
