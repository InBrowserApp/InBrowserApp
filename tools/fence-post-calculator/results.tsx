import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { layout } from "./core/layout"
import type { Messages } from "./client"

export function Results({
  messages: m,
  unit,
  num,
  ready,
  result,
  loopError,
}: {
  messages: Messages
  unit: string
  num: (value: number) => string
  ready: boolean
} & ReturnType<typeof layout>) {
  function distance(n: number) {
    return num(n) + " " + unit
  }
  const rows = result?.runs.map((r, i) => ({
    name: m.run + " " + num(i + 1),
    length: distance(r.length),
    spans: num(r.spans),
    spacing: distance(r.spacing),
    diagram: r.spans <= 24 ? r.marks : undefined,
    marks: r.marks?.map((n) => num(n)).join(" · "),
  }))
  const copy =
    result && rows
      ? [
          m.posts + " " + num(result.posts),
          m.total + " " + distance(result.total),
          m.spans + " " + num(result.spans),
          ...rows.map((row) =>
            [
              row.name + " · " + row.length,
              m.spans + " " + row.spans,
              m.spacing + " " + row.spacing,
              row.marks ? m.marks + " (" + unit + ")\n" + row.marks : m.long,
            ].join("\n")
          ),
        ].join("\n")
      : ""
  return (
    <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 tabular-nums sm:p-5">
      <div aria-live="polite">
        {result ? (
          <dl className="flex flex-wrap items-end justify-between gap-4">
            {(["posts", "spans", "total"] as const).map((key) => (
              <div key={key} className="grid gap-1">
                <dt className="text-sm font-medium">{m[key]}</dt>
                <dd
                  dir="ltr"
                  className={
                    key === "posts"
                      ? "text-4xl font-semibold"
                      : "text-2xl font-semibold"
                  }
                >
                  {key === "total" ? distance(result.total) : num(result[key])}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p
            className={
              loopError
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {loopError ? m.loop : m.empty}
          </p>
        )}
      </div>
      {rows?.map((row) => (
        <div key={row.name} className="grid min-w-0 gap-2 border-t pt-4">
          <h2 className="flex flex-wrap justify-between gap-2 font-semibold">
            {row.name}
            <bdi dir="ltr">{row.length}</bdi>
          </h2>
          {row.diagram && (
            <div
              aria-hidden
              className="relative my-2 flex h-4 items-center justify-between before:absolute before:inset-x-0 before:h-2 before:border-y before:border-muted-foreground"
            >
              {row.diagram.map((n) => (
                <span
                  key={n}
                  className="z-0 h-5 w-1 rounded-sm bg-foreground"
                />
              ))}
            </div>
          )}
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span>
              {m.spans} <bdi>{row.spans}</bdi>
            </span>
            <span>
              {m.spacing}{" "}
              <bdi dir="ltr" className="font-medium">
                {row.spacing}
              </bdi>
            </span>
          </div>
          {row.marks ? (
            <div className="grid gap-1 text-sm">
              <p className="text-muted-foreground">
                {m.marks} <bdi dir="ltr">({unit})</bdi>
              </p>
              <p dir="ltr">{row.marks}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{m.long}</p>
          )}
        </div>
      ))}
      {result && (
        <ToolCopyButton
          key={copy}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
          variant="default"
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      )}
    </section>
  )
}
