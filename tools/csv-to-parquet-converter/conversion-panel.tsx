import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download } from "@workspace/ui/icons"
import { useConversion } from "./use-conversion"
import type { Kind, Messages, Options } from "./types"

const delimiters = [
  ["", "auto"],
  [",", "comma"],
  [";", "semicolon"],
  ["\t", "tab"],
  ["|", "pipe"],
] as const

const selectClass =
  "h-9 rounded-md border bg-background px-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60"

export function Conversion({
  file,
  messages: m,
  lang,
}: {
  file: File
  messages: Messages
  lang: string
}) {
  const [options, setOptions] = useState<Options>({
    delimiter: "",
    header: true,
  })
  const { preview, kinds, status, setKind, download } = useConversion(
    file,
    options
  )
  const title = useId()
  const delimiter = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    if (document.activeElement === document.body) {
      delimiter.current?.focus({ preventScroll: true })
    }
  }, [])
  const number = new Intl.NumberFormat(lang)
  const writing = status === "writing"
  const error = status === "readError" || status === "writeError"

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-3 sm:p-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          {m.delimiter}
          <select
            ref={delimiter}
            className={selectClass}
            value={options.delimiter}
            disabled={writing}
            onChange={(event) =>
              setOptions({ ...options, delimiter: event.currentTarget.value })
            }
          >
            {delimiters.map(([value, label]) => (
              <option key={label} value={value}>
                {m[label]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-h-9 items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={options.header}
            disabled={writing}
            onChange={(event) =>
              setOptions({ ...options, header: event.currentTarget.checked })
            }
          />
          {m.header}
        </label>
      </div>

      {status === "reading" ? (
        <p
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner aria-hidden="true" />
          {m.reading}
        </p>
      ) : null}

      {preview?.rows === 0 ? (
        <p className="text-sm text-muted-foreground" role="status">
          {m.empty}
        </p>
      ) : null}
      {preview && preview.rows > 0 ? (
        <>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h2 id={title} className="font-semibold">
                {m.schema}
              </h2>
              <p
                className="text-sm text-muted-foreground tabular-nums"
                role="status"
              >
                {m.summary
                  .replace("{rows}", number.format(preview.rows))
                  .replace("{columns}", number.format(preview.columns.length))}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">{m.schemaHint}</p>
          </div>
          <div
            className="max-h-96 shrink-0 overflow-auto rounded-md border"
            role="region"
            aria-labelledby={title}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The schema needs keyboard scrolling.
            tabIndex={0}
          >
            <table className="w-full table-fixed text-start text-sm">
              <thead className="sticky top-0 z-10 bg-muted">
                <tr>
                  <th
                    scope="col"
                    className="px-3 py-2 text-start font-medium sm:w-[29%]"
                  >
                    {m.column}
                  </th>
                  <th
                    scope="col"
                    className="w-[58%] px-3 py-2 text-start font-medium sm:w-[28%]"
                  >
                    {m.type}
                  </th>
                  <th
                    scope="col"
                    className="hidden px-3 py-2 text-start font-medium sm:table-cell"
                  >
                    {m.examples}
                  </th>
                </tr>
              </thead>
              <tbody>
                {preview.columns.map(({ name, examples, choices }, index) => {
                  const sample = examples.join(" · ") || "—"
                  return (
                    <tr key={name} className="border-t even:bg-muted/30">
                      <th
                        scope="row"
                        className="px-3 py-2 text-start font-mono text-xs font-medium"
                      >
                        <bdi className="block truncate" title={name}>
                          {name}
                        </bdi>
                        <div
                          dir="auto"
                          className="mt-0.5 truncate font-normal text-muted-foreground sm:hidden"
                          title={sample}
                        >
                          {sample}
                        </div>
                      </th>
                      <td className="p-2">
                        {choices.length === 1 ? (
                          <span className="inline-flex min-h-9 items-center px-2">
                            {m.text}
                          </span>
                        ) : (
                          <select
                            aria-label={m.columnType.replace(
                              "{column}",
                              () => `\u2068${name}\u2069`
                            )}
                            className={`${selectClass} w-full max-w-48`}
                            value={kinds[index]}
                            disabled={writing}
                            onChange={(event) =>
                              setKind(index, event.currentTarget.value as Kind)
                            }
                          >
                            {choices.map((kind) => (
                              <option key={kind} value={kind}>
                                {m[kind]}
                              </option>
                            ))}
                          </select>
                        )}
                      </td>
                      <td className="hidden px-3 py-2 sm:table-cell">
                        <div
                          dir="auto"
                          className="truncate font-mono text-xs text-muted-foreground"
                          title={sample}
                        >
                          {sample}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            {status === "ready" ? (
              <p role="status" className="text-sm text-muted-foreground">
                {m.ready}
              </p>
            ) : null}
            <Button
              size="lg"
              className="w-full sm:w-auto"
              disabled={writing}
              onClick={download}
            >
              {writing ? (
                <Spinner aria-hidden="true" />
              ) : (
                <Download data-icon="inline-start" aria-hidden="true" />
              )}
              {writing ? m.writing : m.download}
            </Button>
          </div>
        </>
      ) : null}

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {m[status]}
        </p>
      ) : null}
    </div>
  )
}
