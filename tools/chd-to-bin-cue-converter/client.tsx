import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  ArrowLeftRight,
  Disc3,
  Download,
  FileText,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import type english from "./messages/en.json"

export type Messages = typeof english

type Result = "working" | "conversionError" | [File, File] | null

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File>()
  const [result, setResult] = useState<Result>(null)
  const [wrongExtension, setWrongExtension] = useState(false)
  const active = useRef<AbortController | null>(null)
  useEffect(() => () => active.current?.abort(), [])

  const working = result === "working"
  const canConvert = file && (result === null || result === "conversionError")
  const output = Array.isArray(result) ? result : null
  const error = wrongExtension
    ? m.wrongExtension
    : result === "conversionError"
      ? m.conversionError
      : ""
  const size = fileSizeFormatter(lang)

  function choose(next: File) {
    if (!/\.chd$/i.test(next.name)) {
      setWrongExtension(true)
      return
    }
    active.current?.abort()
    setFile(next)
    setWrongExtension(false)
    setResult(null)
  }

  async function convert() {
    if (!canConvert) return
    const request = new AbortController()
    active.current = request
    setWrongExtension(false)
    setResult("working")
    try {
      const { convertChd } = await import("./engine/convert")
      const pair = await convertChd(file, request.signal)
      if (!request.signal.aborted) setResult(pair)
    } catch {
      if (!request.signal.aborted) setResult("conversionError")
    }
  }

  function cancel() {
    active.current?.abort()
    setResult(null)
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(file) || undefined}
    >
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        accept=".chd"
        formats="CHD"
        labels={m}
        icon={Disc3}
        onFile={choose}
      />
      {error && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div
        className={
          working || canConvert
            ? "flex flex-wrap items-center gap-3"
            : "sr-only"
        }
      >
        <p
          role="status"
          className={working ? "flex items-center gap-2 text-sm" : "sr-only"}
        >
          {working ? (
            <>
              <Spinner aria-hidden="true" />
              {m.working}
            </>
          ) : output ? (
            m.ready
          ) : null}
        </p>
        {(working || canConvert) && (
          <Button
            type="button"
            variant={working ? "outline" : "default"}
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={working ? cancel : () => void convert()}
          >
            {!working && <ArrowLeftRight aria-hidden="true" />}
            {working ? m.cancel : m.convert}
          </Button>
        )}
      </div>
      {output && (
        <ToolPanelCard>
          <ToolPanelCardContent className="min-w-0 gap-3">
            <div>
              <h2 className="text-base font-semibold">{m.ready}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {m.keepTogether}
              </p>
            </div>
            <ul className="divide-y rounded-md border">
              {output.map((file, index) => {
                const Icon = index === 0 ? Disc3 : FileText
                return (
                  <li
                    key={file.name}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <Icon
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <bdi className="block text-sm font-medium wrap-anywhere">
                          {file.name}
                        </bdi>
                        <bdi className="text-xs text-muted-foreground">
                          {size(file.size)}
                        </bdi>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-8"
                      aria-label={`${m.download} ${file.name}`}
                      onClick={() => downloadBlob(file, file.name)}
                    >
                      <Download aria-hidden="true" />
                      {m.download}
                    </Button>
                  </li>
                )
              })}
            </ul>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
