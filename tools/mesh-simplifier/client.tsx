import { lazy, Suspense, useId, useState } from "react"
import { Download, Layers } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import { MeshFileInput } from "@workspace/ui/components/tool/mesh-file-input/input"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { triangleTarget } from "./model"
import type { MeshSource, Simplified } from "./model"
import type Messages from "./messages/en.json"

const Preview = lazy(() => import("./preview"))
type Copy = typeof Messages

async function sample() {
  return (await import("./example")).example()
}

function worker() {
  return new Worker(new URL("./mesh.worker.ts", import.meta.url), {
    type: "module",
  })
}

function Editor({
  source,
  file,
  lang,
  messages: m,
}: {
  source: MeshSource
  file: File
  lang: string
  messages: Copy
}) {
  const id = useId()
  const [keep, setKeep] = useState(50)
  const [currentResult, setCurrentResult] = useState(false)
  const { result, status, run } = useMeshWorker<Simplified, number>(
    sample,
    worker,
    (file, keep) => ({ file, keep })
  )
  const working = status === "working"
  const output = currentResult && !status ? result?.data : undefined
  const count = source.indices.length / 3
  const after = output?.indices ? output.indices.length / 3 : undefined
  const number = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumSignificantDigits: 2,
  })
  const target = triangleTarget(count, keep)
  const format = source.format.toUpperCase()
  const stem = file.name.replace(/\.[^.]*$/, "") || "mesh"
  return (
    <div className="grid min-w-0 gap-3">
      <p className="truncate text-sm font-medium" dir="auto" title={file.name}>
        {file.name}
      </p>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(18rem,31%)]">
        <Suspense
          fallback={
            <div
              className="h-60 rounded-lg border bg-muted sm:h-[25rem]"
              aria-hidden="true"
            />
          }
        >
          <Preview
            source={source}
            reduced={output?.indices ?? undefined}
            messages={m}
          />
        </Suspense>
        <div className="grid min-w-0 gap-3 rounded-lg border p-3 sm:p-4">
          <div className="grid gap-1.5">
            <div className="flex flex-wrap justify-between gap-2 text-sm font-medium">
              <label htmlFor={`${id}-keep`}>{m.keep}</label>
              <output
                htmlFor={`${id}-keep`}
                aria-hidden="true"
                className="tabular-nums"
              >
                {percent.format(keep / 100)}
              </output>
            </div>
            <input
              type="range"
              id={`${id}-keep`}
              min={1}
              max={99}
              step={1}
              value={keep}
              aria-valuetext={percent.format(keep / 100)}
              aria-describedby={`${id}-target`}
              className="h-8 w-full accent-primary"
              disabled={working}
              onChange={(event) => {
                setKeep(event.currentTarget.valueAsNumber)
                setCurrentResult(false)
              }}
            />
            <p id={`${id}-target`} className="text-xs text-muted-foreground">
              {m.target.replace("{count}", () => number.format(target))}
            </p>
          </div>
          <dl className="grid gap-2 border-t pt-3 text-sm">
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
              <dt>{m.original}</dt>
              <dd className="text-muted-foreground">
                <bdi className="font-medium text-foreground">
                  {number.format(count)}
                </bdi>{" "}
                {m.triangles}
              </dd>
            </div>
            {after !== undefined && (
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                <dt>{m.simplified}</dt>
                <dd className="text-muted-foreground">
                  <bdi className="font-medium text-foreground">
                    {number.format(after)}
                  </bdi>{" "}
                  {m.triangles}
                </dd>
              </div>
            )}
          </dl>
          {after !== undefined && (
            <p className="text-xs text-muted-foreground">
              {m.fewer.replace("{percent}", () =>
                percent.format(1 - after / count)
              )}
            </p>
          )}
          {after !== undefined && after > target && (
            <p className="text-xs text-muted-foreground">{m.overTarget}</p>
          )}
          <Button
            type="button"
            variant={output?.indices ? "outline" : "default"}
            disabled={working}
            onClick={() => {
              setCurrentResult(true)
              void run(file, keep)
            }}
          >
            {working ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Layers data-icon="inline-start" aria-hidden="true" />
            )}
            {working ? m.working : m.simplify}
          </Button>
          <p className="sr-only" role="status">
            {working ? m.working : output?.indices ? m.ready : ""}
          </p>
          {output?.indices && (
            <Button
              type="button"
              onClick={() =>
                downloadBlob(output.blob, `${stem}-simplified.${source.format}`)
              }
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download.replace("{format}", format)}
            </Button>
          )}
          {currentResult &&
            (status === "failed" || output?.indices === null) && (
              <Alert
                variant={status === "failed" ? "destructive" : "default"}
                className="text-start"
              >
                <AlertDescription>
                  {status === "failed" ? m.failed : m.noReduction}
                </AlertDescription>
              </Alert>
            )}
        </div>
      </div>
    </div>
  )
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Copy
}) {
  const { result, run, status } = useMeshWorker<MeshSource>(
    sample,
    worker,
    (file) => ({ file })
  )
  return (
    <MeshFileInput
      accept=".stl,.obj"
      open={m.open}
      example={m.example}
      drop={m.drop}
      privacy={m.privacy}
      icon={<Layers aria-hidden="true" />}
      filled={Boolean(result)}
      onFile={run}
      onExample={() => void run()}
      working={status === "working" ? m.loading : undefined}
      error={status === "failed" ? m.invalid : undefined}
    >
      {result && !status && (
        <Editor
          key={result.id}
          file={result.file}
          source={result.data}
          lang={lang}
          messages={m}
        />
      )}
    </MeshFileInput>
  )
}
