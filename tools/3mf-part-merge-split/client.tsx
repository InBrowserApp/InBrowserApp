import { useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Box, FileArchive, Merge, Split } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import type { Operation, PartResult } from "./parts.worker"
import type English from "./messages/en.json"

type Selection = File[] | "sample"
type Settings = { mode: Operation; extraFiles?: File[] }

async function sample() {
  const { exampleFile } = await import("@workspace/ui/model-viewer-loader")
  return exampleFile("3mf")
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const [mode, setMode] = useState<Operation>("merge")
  const [selection, setSelection] = useState<Selection>()
  const { result, status, run } = useMeshWorker<PartResult, Settings>(
    sample,
    () =>
      new Worker(new URL("./parts.worker.ts", import.meta.url), {
        type: "module",
      }),
    (file, settings) => ({
      mode: settings?.mode,
      files: [file, ...(settings?.extraFiles ?? [])],
    })
  )
  const completed = status ? undefined : result
  const output = completed?.data.kind === "ready" ? completed.data : undefined
  const failure =
    status === "failed"
      ? m.failed
      : completed?.data.kind === "unsupported"
        ? m.unsupported
        : undefined
  const merging = mode === "merge"
  const working = status === "working"
  const readyLabel = merging ? m.mergeReady : m.splitReady
  const files = selection === "sample" ? undefined : selection
  const additionalFiles = merging ? files?.slice(1) : undefined
  const name = files?.[0]?.name || completed?.file.name || ""
  const buttons = [
    { mode: "merge" as const, label: m.merge, icon: Merge },
    { mode: "split" as const, label: m.split, icon: Split },
  ]

  function start(next: Selection, operation = mode) {
    setSelection(next)
    const files = next === "sample" ? undefined : next
    void run(files?.[0], {
      mode: operation,
      extraFiles: operation === "merge" ? files?.slice(1) : undefined,
    })
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div
        role="group"
        aria-label={m.operation}
        className="flex flex-wrap gap-2"
      >
        {buttons.map(({ mode: option, label, icon: Icon }) => (
          <Button
            key={option}
            type="button"
            variant={mode === option ? "default" : "outline"}
            aria-pressed={mode === option}
            className="min-h-11"
            onClick={() => {
              if (mode === option) return
              setMode(option)
              if (selection) start(selection, option)
            }}
          >
            <Icon data-icon="inline-start" aria-hidden="true" />
            {label}
          </Button>
        ))}
      </div>
      <FileDropPicker
        name={name}
        accept=".3mf,model/3mf"
        formats=".3mf"
        icon={Box}
        labels={{
          chooseFile: merging ? m.chooseMerge : m.chooseSplit,
          changeFile: m.changeFile,
          dropHint: merging ? m.mergeDrop : m.splitDrop,
          privacy: m.privacy,
        }}
        example={{ label: m.example, onClick: () => start("sample") }}
        {...(merging
          ? { onFiles: (files: File[]) => start(files) }
          : { onFile: (file: File) => start([file]) })}
      />
      {additionalFiles?.length ? (
        <ul className="flex min-w-0 flex-wrap gap-2 text-sm text-muted-foreground">
          {additionalFiles.map((file, index) => (
            <li
              key={index}
              className="rounded-md bg-muted px-2 py-1 wrap-anywhere"
            >
              <bdi>{file.name}</bdi>
            </li>
          ))}
        </ul>
      ) : null}
      <p
        role="status"
        className={working ? "flex items-center gap-2 text-sm" : "sr-only"}
      >
        {working ? (
          <>
            <Spinner aria-hidden="true" />
            {merging ? m.merging : m.splitting}
          </>
        ) : output ? (
          readyLabel
        ) : null}
      </p>
      {failure && (
        <Alert variant="destructive">
          <AlertDescription>{failure}</AlertDescription>
        </Alert>
      )}
      {output && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 [&>a]:min-h-11">
            <div className="flex min-w-0 flex-1 basis-52 items-start gap-3">
              <FileArchive
                className="mt-1 size-5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{readyLabel}</p>
                <p className="font-medium wrap-anywhere">
                  <bdi>{output.archive.name}</bdi>
                </p>
              </div>
            </div>
            <DocumentDownload
              file={output.archive}
              filename={output.archive.name}
              label={merging ? m.downloadModel : m.downloadZip}
              focusOnReady
            />
          </div>
          {output.parts.length > 0 && (
            <section className="grid min-w-0 gap-2">
              <h2 className="text-base font-semibold">
                {m.parts}{" "}
                <bdi>
                  ({new Intl.NumberFormat(lang).format(output.parts.length)})
                </bdi>
              </h2>
              <ul className="grid min-w-0 gap-2 sm:grid-cols-2">
                {output.parts.map((file) => (
                  <li
                    key={file.name}
                    className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border p-3 [&>a]:min-h-11"
                  >
                    <bdi className="min-w-0 flex-1 basis-28 wrap-anywhere">
                      {file.name}
                    </bdi>
                    <DocumentDownload
                      file={file}
                      filename={file.name}
                      label={m.downloadPart}
                      accessibleLabel={`${m.downloadPart} ${file.name}`}
                      variant="outline"
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  )
}
