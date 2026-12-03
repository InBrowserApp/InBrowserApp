import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useEffect, useId, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Ruler } from "@workspace/ui/icons"
import { examplePair } from "./example"
import { Overlay } from "./overlay"
import { createComparisonWorker } from "./worker"
import type { ComparisonResponse, Side } from "./worker"
import type English from "./messages/en.json"

type Files = Partial<Record<Side, File>>

function DrawingPicker({
  title,
  file,
  error,
  messages,
  onFile,
}: {
  title: string
  file?: File
  error?: string
  messages: typeof English
  onFile: (file: File) => void
}) {
  const id = useId()
  return (
    <section className="grid min-w-0 gap-2" aria-labelledby={id}>
      <h2 id={id} className="text-sm font-medium">
        {title}
      </h2>
      <FileDropPicker
        name={file?.name ?? ""}
        accept=".dxf"
        formats=".dxf"
        icon={Ruler}
        labels={{
          chooseFile: messages.chooseFile,
          changeFile: messages.changeFile,
          dropHint: messages.dropHint,
        }}
        onFile={onFile}
      />
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </section>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const [files, setFiles] = useState<Files>({})
  const [sample, setSample] = useState<"loading" | "failed">()
  const [output, setOutput] = useState<{
    files: Files
    response: ComparisonResponse
  }>()
  const response = output?.files === files ? output.response : undefined
  const comparing = Boolean(files.before && files.after && !response)
  const busy = comparing || sample === "loading"
  const { before, after } = files

  useEffect(() => {
    if (!before || !after) return
    let worker: Worker
    try {
      worker = createComparisonWorker()
    } catch {
      setOutput({ files, response: { kind: "compareFailed" } })
      return
    }
    function finish(response: ComparisonResponse) {
      worker.terminate()
      setOutput({ files, response })
    }
    worker.onmessage = (event: MessageEvent<ComparisonResponse>) =>
      finish(event.data)
    worker.onerror = () => finish({ kind: "compareFailed" })
    worker.postMessage({ before, after, lang })
    return () => worker.terminate()
  }, [before, after, files, lang])

  async function loadExample() {
    setSample("loading")
    try {
      const example = await examplePair()
      setFiles((current) =>
        current.before || current.after ? current : example
      )
      setSample(undefined)
    } catch {
      setSample("failed")
    }
  }

  function pick(side: Side, file: File) {
    setSample(undefined)
    setFiles((current) => ({ ...current, [side]: file }))
  }

  function errorFor(side: Side) {
    return response?.kind === "rejected" && response.side === side
      ? m[response.reason]
      : undefined
  }
  const error =
    response?.kind === "empty"
      ? m.empty
      : response?.kind === "compareFailed" ||
          (sample === "failed" && !before && !after)
        ? m.compareFailed
        : undefined
  const number = new Intl.NumberFormat(lang)

  return (
    <ExpandableWorkspace
      label={m.preview}
      messages={m}
      active={response?.kind === "ready"}
    >
      <div className="grid min-w-0 gap-4">
        <div className="grid min-w-0 items-start gap-3 sm:grid-cols-2">
          {(["before", "after"] as const).map((side) => (
            <DrawingPicker
              key={side}
              title={m[side]}
              file={files[side]}
              messages={m}
              error={errorFor(side)}
              onFile={(file) => pick(side, file)}
            />
          ))}
        </div>
        <div className="grid justify-items-center gap-2">
          {!before && !after && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              disabled={busy}
              onClick={() => void loadExample()}
            >
              {m.example}
            </Button>
          )}
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
        <p
          role="status"
          className={busy ? "flex items-center gap-2 text-sm" : "sr-only"}
        >
          {busy ? (
            <>
              <Spinner aria-hidden="true" />
              {m.reading}
            </>
          ) : (
            response?.kind === "ready" &&
            (response.result.layers.length ? m.changes : m.match)
          )}
        </p>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {response?.kind === "ready" && (
          <>
            <Overlay comparison={response.result} messages={m} />
            {response.result.layers.length ? (
              <section className="min-w-0 rounded-xl border p-4">
                <h2 className="text-sm font-medium">{m.changes}</h2>
                <p className="mb-3 text-xs text-muted-foreground">
                  {m.countHint}
                </p>
                <table className="w-full table-fixed text-sm">
                  <thead>
                    <tr className="text-muted-foreground">
                      <th
                        scope="col"
                        className="w-1/2 pb-2 text-start font-medium"
                      >
                        {m.layer}
                      </th>
                      <th
                        scope="col"
                        className="pb-2 text-end font-medium wrap-anywhere"
                      >
                        {m.added}
                      </th>
                      <th
                        scope="col"
                        className="pb-2 text-end font-medium wrap-anywhere"
                      >
                        {m.removed}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {response.result.layers.map((layer) => (
                      <tr key={layer.name} className="border-t">
                        <th
                          scope="row"
                          className="py-2 text-start font-normal wrap-anywhere"
                        >
                          <bdi>{layer.name}</bdi>
                        </th>
                        <td className="py-2 text-end tabular-nums">
                          {number.format(layer.added)}
                        </td>
                        <td className="py-2 text-end tabular-nums">
                          {number.format(layer.removed)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ) : (
              <p className="text-sm text-muted-foreground">{m.match}</p>
            )}
          </>
        )}
      </div>
    </ExpandableWorkspace>
  )
}
