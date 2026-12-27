import { useRef, useState } from "react"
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
  const [pair, setPair] = useState(empty)
  const pending = useRef<Partial<Record<Side, File>>>({})
  const n = new Intl.NumberFormat(lang).format
  const a = pair.a.values,
    b = pair.b.values
  const diff = a && b ? compare(a, b) : null
  const same = diff && m.same + " · " + n(diff.same)
  const report = diff
    ? [
        ...groups.map((key) =>
          [m[key] + " · " + n(diff[key].length), ...diff[key]].join("\n")
        ),
        same,
      ].join("\n\n")
    : ""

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
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {(["a", "b"] as const).map((side) => {
          const { values, issue, line } = pair[side]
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
                className="min-h-20 resize-none border-dashed bg-muted/30 px-3 py-6 text-center"
                spellCheck={false}
                autoComplete="off"
                aria-label={m.paste + " · " + m[side]}
                placeholder={values ? m.loaded : m.paste}
                value=""
                onChange={() => {}}
                onPaste={(e) => {
                  e.preventDefault()
                  update(side, parse(e.clipboardData.getData("text/plain")))
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const file = e.dataTransfer.files[0]
                  if (file) void load(side, file)
                  else if (e.dataTransfer.types.includes("text/plain"))
                    update(side, parse(e.dataTransfer.getData("text/plain")))
                }}
              />
              <div role="status" className="text-sm empty:hidden">
                {values && (
                  <p className="font-medium">
                    {m.count} · {n(Object.keys(values).length)}
                  </p>
                )}
                {issue && (
                  <p
                    className={
                      values
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-destructive"
                    }
                  >
                    {m[issue].replace("{line}", n(line ?? 0))}
                  </p>
                )}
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
            {groups.map((key) => (
              <div key={key}>
                <h2 className="font-semibold">
                  <bdi>{m[key]}</bdi> · {n(diff[key].length)}
                </h2>
                {diff[key].length > 0 && (
                  <pre
                    dir="ltr"
                    className="mt-2 max-h-64 overflow-auto text-sm whitespace-pre-wrap"
                  >
                    {diff[key].join("\n")}
                  </pre>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t pt-3">
            <p role="status" className="me-auto text-sm">
              {groups.every((key) => !diff[key].length) && m.identical + " "}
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
