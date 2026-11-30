import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { BookOpen, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { convertManuscript } from "./convert"
import type { Manuscript, Messages, SourceFormat } from "./types"

type Output = Awaited<ReturnType<typeof convertManuscript>>

const initial: Manuscript = {
  format: "markdown",
  source: "",
  title: "",
  author: "",
  language: "",
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [manuscript, setManuscript] = useState(initial)
  const [output, setOutput] = useState<Output | null>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const active = useRef<AbortController | null>(null)
  const submitButton = useRef<HTMLButtonElement>(null)
  const fileImport = useTextFileImport()

  useEffect(() => () => active.current?.abort(), [])

  function stop() {
    active.current?.abort()
    active.current = null
    setPending(false)
  }

  function update(patch: Partial<Manuscript>) {
    stop()
    setOutput(null)
    setError(null)
    setManuscript((previous) => ({ ...previous, ...patch }))
  }

  function openFile(file: File) {
    stop()
    setError(null)
    void fileImport.read(
      file,
      (source) =>
        update({
          source,
          format: /\.html?$/i.test(file.name) ? "html" : "markdown",
        }),
      () => setError(m.fileError)
    )
  }

  async function convert(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (active.current) return
    fileImport.cancel()
    const job = new AbortController()
    active.current = job
    setPending(true)
    setError(null)
    setOutput(null)
    try {
      const { convertManuscript } = await import("./convert")
      const file = await convertManuscript(manuscript, job.signal, m)
      if (!job.signal.aborted) setOutput(file)
    } catch (reason) {
      if (!job.signal.aborted) {
        setError(
          reason instanceof Error && reason.message === "empty"
            ? m.empty
            : m.failed
        )
      }
    } finally {
      if (active.current === job) {
        active.current = null
        setPending(false)
      }
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent>
          <form onSubmit={convert} className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="grid gap-2">
                <Label htmlFor="epub-source-format">{m.format}</Label>
                <select
                  id="epub-source-format"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  value={manuscript.format}
                  onChange={(event) =>
                    update({
                      format: event.currentTarget.value as SourceFormat,
                    })
                  }
                >
                  <option value="markdown">Markdown</option>
                  <option value="html">HTML</option>
                </select>
              </div>
              <ToolOpenTextFile
                label={m.openFile}
                accept=".md,.markdown,.html,.htm,text/markdown,text/html"
                onFile={openFile}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="epub-source">{m.source}</Label>
              <Textarea
                id="epub-source"
                rows={10}
                dir="auto"
                spellCheck={false}
                className="resize-y font-mono"
                value={manuscript.source}
                onChange={(event) => {
                  fileImport.cancel()
                  update({ source: event.currentTarget.value })
                }}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="epub-title">{m.title}</Label>
                <Input
                  id="epub-title"
                  value={manuscript.title}
                  onChange={(event) =>
                    update({ title: event.currentTarget.value })
                  }
                  placeholder={m.titleHint}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="epub-author">{m.author}</Label>
                <Input
                  id="epub-author"
                  value={manuscript.author}
                  onChange={(event) =>
                    update({ author: event.currentTarget.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="epub-language">{m.language}</Label>
                <Input
                  id="epub-language"
                  dir="ltr"
                  value={manuscript.language}
                  onChange={(event) =>
                    update({ language: event.currentTarget.value })
                  }
                  placeholder="en"
                />
              </div>
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertTitle>{error}</AlertTitle>
              </Alert>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                ref={submitButton}
                type="submit"
                disabled={!manuscript.source.trim()}
                aria-disabled={pending || undefined}
                className="min-h-11 aria-disabled:opacity-50 sm:min-h-8"
              >
                {pending ? (
                  <Spinner aria-hidden="true" />
                ) : (
                  <BookOpen aria-hidden="true" />
                )}
                {pending ? m.converting : m.convert}
              </Button>
              {pending && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    stop()
                    submitButton.current?.focus()
                  }}
                  className="min-h-11 sm:min-h-8"
                >
                  {m.cancel}
                </Button>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{m.privacy}</p>
          </form>
        </CardContent>
      </Card>
      <p role="status" className="sr-only">
        {pending ? m.converting : output && m.ready}
      </p>
      {output && (
        <Card>
          <CardHeader className="gap-3 sm:flex sm:items-start sm:justify-between">
            <div className="space-y-1">
              <CardTitle role="heading" aria-level={2}>
                {m.ready}
              </CardTitle>
              <p className="font-medium wrap-anywhere">
                <bdi>{output.title}</bdi>
              </p>
              <dl className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <dt>{m.chapterCount}</dt>
                <dd>
                  {new Intl.NumberFormat(lang).format(output.chapterCount)}
                </dd>
              </dl>
            </div>
            <Button
              onClick={() => downloadBlob(output.file, output.filename)}
              className="min-h-11 sm:min-h-8"
            >
              <Download aria-hidden="true" />
              {m.download}
            </Button>
          </CardHeader>
          {(output.missing || output.unresolved) && (
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              {output.missing && <p>{m.missingImages}</p>}
              {output.unresolved && <p>{m.unresolvedLinks}</p>}
            </CardContent>
          )}
        </Card>
      )}
    </div>
  )
}
