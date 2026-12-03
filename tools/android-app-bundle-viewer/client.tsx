import { useEffect, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Box, Folder } from "@workspace/ui/icons"
import type { Bundle } from "./inspect"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "guide">
type Selection = { file?: File }
type Result = { file: File; bundle: Bundle } | { error: true }

async function readSelection(selection: Selection) {
  const file =
    selection.file ??
    (await import("./example").then(({ sampleBundle }) => sampleBundle()))
  const { inspectBundle } = await import("./inspect")
  return { file, bundle: await inspectBundle(file) }
}

function BundleDetails({
  bundle,
  messages: m,
}: {
  bundle: Bundle
  messages: Messages
}) {
  const fields = [
    [m.packageName, bundle.packageName],
    [m.versionName, bundle.versionName],
    [m.versionCode, bundle.versionCode],
    [m.minSdk, bundle.minSdk],
    [m.targetSdk, bundle.targetSdk],
  ]

  return (
    <div className="grid min-w-0 gap-6 overflow-auto p-4 sm:p-5">
      <section className="grid gap-3">
        <h2 className="font-semibold">{m.summary}</h2>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {fields.map(([label, value], index) => (
            <div
              key={label}
              className={
                index === 0
                  ? "col-span-full rounded-lg border px-3 py-2.5"
                  : "min-w-0 rounded-lg border px-3 py-2.5"
              }
            >
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-sm font-medium wrap-anywhere">
                {value ? (
                  <bdi dir="ltr" className="font-mono">
                    {value}
                  </bdi>
                ) : (
                  m.unspecified
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="grid min-w-0 gap-3">
        <h2 className="font-semibold">{m.modules}</h2>
        <div className="rounded-lg border">
          <Table className="table-fixed whitespace-normal">
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead className="w-2/5 whitespace-normal sm:w-1/3">
                  {m.module}
                </TableHead>
                <TableHead className="whitespace-normal">{m.abis}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bundle.modules.map((module) => (
                <TableRow key={module.name}>
                  <TableCell className="font-mono wrap-anywhere whitespace-normal">
                    <bdi dir="ltr">{module.name}</bdi>
                  </TableCell>
                  <TableCell className="whitespace-normal">
                    {module.abis.length ? (
                      <ul className="flex flex-wrap gap-1.5">
                        {module.abis.map((abi) => (
                          <li
                            key={abi}
                            className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs wrap-anywhere"
                          >
                            <bdi dir="ltr">{abi}</bdi>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-muted-foreground">{m.noAbis}</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<Selection | null>(null)
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    if (!selection) return
    let stale = false
    void readSelection(selection).then(
      (value) => {
        if (!stale) setResult(value)
      },
      () => {
        if (!stale) setResult({ error: true })
      }
    )
    return () => {
      stale = true
    }
  }, [selection])

  const view = result && "bundle" in result ? result : null
  const file = view?.file ?? selection?.file ?? null
  const busy = Boolean(selection && !result)
  const error = result && "error" in result
  const errorMessage = error ? (
    <Alert variant="destructive" className="m-3 w-auto">
      <AlertDescription>{m.invalid}</AlertDescription>
    </Alert>
  ) : null

  function open(next: Selection | null) {
    setResult(null)
    setSelection(next)
  }

  return (
    <DocumentWorkspace
      tool="android-app-bundle-viewer"
      file={file}
      onFile={(next) => open(next ? { file: next } : null)}
      accept=".aab"
      active={Boolean(view)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-60">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Box aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            <Button data-file-open onClick={chooseFile}>
              <Folder data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button variant="outline" disabled={busy} onClick={() => open({})}>
              {busy ? (
                <Spinner data-icon="inline-start" aria-hidden="true" />
              ) : null}
              {busy ? m.loading : m.example}
            </Button>
          </div>
          {errorMessage}
        </Empty>
      )}
    >
      {file && busy ? (
        <p
          role="status"
          className="flex min-h-32 items-center justify-center gap-2 text-sm"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      ) : null}
      {file ? errorMessage : null}
      {view ? <BundleDetails bundle={view.bundle} messages={m} /> : null}
    </DocumentWorkspace>
  )
}
