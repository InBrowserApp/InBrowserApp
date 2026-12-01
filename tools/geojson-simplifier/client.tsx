import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Download, FileJson2, Scissors } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Response, Simplified } from "./core/simplify"
import { example } from "./example"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

type Props = Readonly<{ messages: Messages; lang: string }>
type View = "original" | "simplified"

const defaultPercentage = 35

export default function Client({ messages, lang }: Props) {
  const [file, setFile] = useState<File>()
  const [percentage, setPercentage] = useState(defaultPercentage)
  const [result, setResult] = useState<Simplified>()
  const [view, setView] = useState<View>("simplified")
  const [reading, setReading] = useState(false)
  const [error, setError] = useState<"invalid" | "invalidCoordinates">()
  const worker = useRef<Worker | null>(null)
  const slider = useRef<HTMLInputElement>(null)
  const hint = useId()
  const count = new Intl.NumberFormat(lang)
  const ratio = new Intl.NumberFormat(lang, { style: "percent" })
  const bytes = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "kilobyte",
    maximumFractionDigits: 2,
  })

  useEffect(
    () => () => {
      const current = worker.current
      worker.current = null
      current?.terminate()
    },
    []
  )

  function run(input: File, keep: number) {
    worker.current?.terminate()
    const current = new Worker(
      new URL("./simplify.worker.ts", import.meta.url),
      { type: "module" }
    )
    worker.current = current
    setReading(true)
    setError(undefined)

    function finish(response: Response) {
      if (worker.current !== current) return
      worker.current = null
      current.terminate()
      setReading(false)
      if (response.kind === "error") {
        setError(response.error)
      } else {
        setResult(response.result)
        setView("simplified")
      }
    }

    current.onmessage = ({ data }: MessageEvent<Response>) => finish(data)
    current.onerror = (event) => {
      event.preventDefault()
      finish({ kind: "error", error: "invalid" })
    }
    current.postMessage({ file: input, percentage: keep })
  }

  function open(input: File) {
    setFile(input)
    setResult(undefined)
    run(input, percentage)
  }

  function download() {
    const name = file!.name.replace(/\.(geojson|json)$/i, "")
    downloadBlob(
      new Blob([result!.file], { type: "application/geo+json" }),
      `${name}-simplified.geojson`
    )
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept=".geojson,.json"
        formats=".geojson, .json"
        icon={FileJson2}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => {
            open(
              new File([example], "districts.geojson", {
                type: "application/geo+json",
              })
            )
            slider.current?.focus()
          },
        }}
        onFile={open}
      />
      {reading && (
        <p className="text-sm text-muted-foreground" role="status">
          {messages.reading}
        </p>
      )}
      {error && (
        <p className="text-sm text-destructive" role="status">
          {messages[error]}
        </p>
      )}
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]">
        <Card className="min-w-0">
          <CardContent className="grid gap-4">
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              <span className="flex items-center justify-between gap-3">
                {messages.retain}
                <bdi className="font-semibold tabular-nums" aria-hidden="true">
                  {ratio.format(percentage / 100)}
                </bdi>
              </span>
              <input
                ref={slider}
                className="h-8 w-full cursor-pointer accent-primary"
                aria-describedby={hint}
                aria-valuetext={ratio.format(percentage / 100)}
                type="range"
                min="1"
                max="100"
                value={percentage}
                onChange={(event) =>
                  setPercentage(event.currentTarget.valueAsNumber)
                }
              />
            </label>
            <p id={hint} className="text-xs text-muted-foreground">
              {messages.hint}
            </p>
            {file && (
              <Button
                className="min-h-11 w-full sm:min-h-0"
                disabled={reading || result?.percentage === percentage}
                onClick={() => run(file, percentage)}
              >
                <Scissors aria-hidden="true" />
                {messages.apply}
              </Button>
            )}
          </CardContent>
        </Card>
        {result && (
          <div className="grid min-w-0 gap-3">
            {result.original.vertices > 0 && (
              <>
                <div className="flex flex-wrap gap-2">
                  {(["original", "simplified"] as const).map((mode) => (
                    <Button
                      key={mode}
                      variant={mode === view ? "secondary" : "outline"}
                      aria-pressed={mode === view}
                      className="min-h-11 whitespace-normal sm:min-h-0"
                      onClick={() => setView(mode)}
                    >
                      {messages[mode]}
                    </Button>
                  ))}
                </div>
                <OfflineMap
                  messages={messages}
                  features={result[view].features}
                  preserveView
                />
              </>
            )}
            <div className="grid min-w-0 gap-3 rounded-lg border bg-card p-4">
              <table className="w-full text-start text-sm">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <td />
                    <th scope="col" className="pb-2 text-start font-medium">
                      {messages.original}
                    </th>
                    <th scope="col" className="pb-2 text-start font-medium">
                      {messages.simplified}{" "}
                      <bdi>({ratio.format(result.percentage / 100)})</bdi>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      scope="row"
                      className="py-1.5 pe-2 text-start font-medium"
                    >
                      {messages.vertices}
                    </th>
                    <td className="tabular-nums">
                      {count.format(result.original.vertices)}
                    </td>
                    <td className="font-semibold tabular-nums">
                      {count.format(result.simplified.vertices)}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="pe-2 text-start font-medium">
                      {messages.bytes}
                    </th>
                    <td>
                      <bdi>{bytes.format(result.original.bytes / 1000)}</bdi>
                    </td>
                    <td>
                      <bdi>{bytes.format(result.simplified.bytes / 1000)}</bdi>
                    </td>
                  </tr>
                </tbody>
              </table>
              {!result.original.vertices ? (
                <p className="text-sm text-muted-foreground">
                  {messages.empty}
                </p>
              ) : result.original.vertices === result.simplified.vertices ? (
                <p className="text-sm text-muted-foreground">
                  {messages.unchanged}
                </p>
              ) : null}
              <Button
                className="min-h-11 w-full sm:min-h-0 sm:w-auto sm:justify-self-end"
                disabled={reading}
                onClick={download}
              >
                <Download aria-hidden="true" />
                {messages.download}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
