import { useId, useMemo, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, Download, Layers, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { addressLabel, getExport, getRegions, makeBinary } from "./core/binary"
import type { parseFirmware } from "./core/parse"
import type { Messages } from "./types"

type Firmware = ReturnType<typeof parseFirmware>

function RecordChecks({
  image,
  m,
  lang,
}: {
  image: Firmware
  m: Messages
  lang: string
}) {
  if (image.issues.length === 0)
    return (
      <p
        role="status"
        className="flex items-center gap-2 px-1 text-sm text-muted-foreground"
      >
        <Check className="size-4" aria-hidden="true" /> {m.checksPassed}
      </p>
    )

  const numbers = new Intl.NumberFormat(lang)
  return (
    <section
      className="rounded-xl border border-destructive/35 bg-destructive/5 px-4 py-3"
      aria-label={m.diagnostics}
    >
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <TriangleAlert
          className="size-4 shrink-0 text-destructive"
          aria-hidden="true"
        />{" "}
        {m.diagnostics}
      </h2>
      <ul className="mt-2 max-h-48 space-y-1 overflow-auto text-sm text-muted-foreground">
        {image.issues.map(({ code, line }) => (
          <li key={`${line}-${code}`}>
            {line > 0 && (
              <strong className="me-2 font-medium text-foreground">
                {m.line.replace("{number}", numbers.format(line))}
              </strong>
            )}
            {m[code]}
          </li>
        ))}
      </ul>
    </section>
  )
}

function AddressMap({
  image,
  m,
  byteSize,
}: {
  image: Firmware
  m: Messages
  byteSize: (bytes: number) => string
}) {
  const regions = useMemo(() => getRegions(image.chunks), [image.chunks])
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? regions : regions.slice(0, 10)
  return (
    <ToolPanelCard>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <h2>{m.addressMap}</h2>
          <bdi className="ms-auto rounded bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
            {image.format}
          </bdi>
        </CardTitle>
      </CardHeader>
      <ToolPanelCardContent className="gap-4">
        {regions.length > 0 ? (
          <>
            {regions.length <= 40 && (
              <div
                className="flex h-3 overflow-hidden rounded-full bg-muted"
                dir="ltr"
                aria-hidden="true"
              >
                {regions.map(({ kind, start, end }) => (
                  <div
                    key={start}
                    style={{ flex: end - start + 1 }}
                    className={
                      kind === "data" ? "min-w-1 bg-primary/80" : "min-w-1"
                    }
                  />
                ))}
              </div>
            )}
            <div className="max-h-[28rem] overflow-auto">
              <table className="w-full text-start text-xs sm:text-sm">
                <thead className="sticky top-0 border-b bg-card text-muted-foreground">
                  <tr>
                    <th
                      scope="col"
                      className="pe-2 pb-2 text-start font-medium"
                    >
                      {m.kind}
                    </th>
                    <th
                      scope="col"
                      className="pe-2 pb-2 text-start font-medium"
                    >
                      {m.start}
                    </th>
                    <th
                      scope="col"
                      className="pe-2 pb-2 text-start font-medium"
                    >
                      {m.end}
                    </th>
                    <th scope="col" className="pb-2 text-end font-medium">
                      {m.size}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {visible.map(({ kind, start, end }) => (
                    <tr
                      key={start}
                      className={kind === "gap" ? "text-muted-foreground" : ""}
                    >
                      <td className="py-2 pe-2">{m[kind]}</td>
                      <td className="py-2 pe-2 font-mono">
                        <bdi>{addressLabel(start)}</bdi>
                      </td>
                      <td className="py-2 pe-2 font-mono">
                        <bdi>{addressLabel(end)}</bdi>
                      </td>
                      <td className="py-2 text-end tabular-nums">
                        {byteSize(end - start + 1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {regions.length > 10 && (
              <Button
                type="button"
                variant="outline"
                className="self-start"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? m.showLess : m.showAll}
              </Button>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.noData}</p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

function ExportBinary({
  image,
  filename,
  m,
  byteSize,
}: {
  image: Firmware
  filename: string
  m: Messages
  byteSize: (bytes: number) => string
}) {
  const id = useId()
  const first = image.chunks[0]!
  const last = image.chunks.at(-1)!
  const [start, setStart] = useState(addressLabel(first.start))
  const [end, setEnd] = useState(
    addressLabel(last.start + last.bytes.length - 1)
  )
  const [fill, setFill] = useState("FF")
  const blocked = image.issues.some(({ code }) => code !== "missingEnd")
  const range = useMemo(
    () => getExport(image.chunks, start, end, fill),
    [image.chunks, start, end, fill]
  )

  return (
    <ToolPanelCard>
      <CardHeader>
        <CardTitle>
          <h2>{m.export}</h2>
        </CardTitle>
      </CardHeader>
      <ToolPanelCardContent className="gap-4">
        <p className="text-sm text-muted-foreground" id={`${id}-help`}>
          {m.exportHelp}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {(
            [
              ["start", start, setStart],
              ["end", end, setEnd],
              ["fill", fill, setFill],
            ] as const
          ).map(([field, value, setValue]) => (
            <label key={field} className="grid gap-1.5 text-sm font-medium">
              {m[field]}
              <Input
                dir="ltr"
                className="font-mono"
                autoComplete="off"
                spellCheck={false}
                aria-describedby={`${id}-help`}
                value={value}
                onChange={(event) => setValue(event.target.value)}
              />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button
            type="button"
            disabled={blocked || "error" in range}
            onClick={() => {
              if ("error" in range) return
              const output = makeBinary(image.chunks, range)
              const stem = filename.replace(/\.[^.]+$/, "") || "firmware"
              downloadBlob(
                new Blob([output], { type: "application/octet-stream" }),
                `${stem}.bin`
              )
            }}
          >
            <Download aria-hidden="true" /> {m.download}
          </Button>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {blocked
              ? m.blocked
              : "error" in range
                ? m[range.error]
                : m.outputSize
                    .replace("{size}", byteSize(range.size))
                    .replace("{fill}", byteSize(range.padding))}
          </p>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export function FirmwareResults({
  image,
  filename,
  m,
  lang,
}: {
  image: Firmware
  filename: string
  m: Messages
  lang: string
}) {
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(lang, {
        style: "unit",
        unit: "byte",
        unitDisplay: "short",
      }),
    [lang]
  )
  return (
    <div className="grid gap-4">
      <RecordChecks image={image} m={m} lang={lang} />
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <AddressMap image={image} m={m} byteSize={formatter.format} />
        {image.chunks.length > 0 && (
          <ExportBinary
            image={image}
            filename={filename}
            m={m}
            byteSize={formatter.format}
          />
        )}
      </div>
    </div>
  )
}
