import { useId, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText } from "@workspace/ui/icons"
import { decodeNfo, nfoEncodings } from "./core/encoding"

import type { NfoEncoding } from "./core/encoding"
import type english from "./messages/en.json"

export type Messages = typeof english

type NfoFile =
  | { name: string; state: "reading" | "failed" }
  | { name: string; state: "ready"; bytes: Uint8Array; revision: number }

const names = {
  cp437: "CP437",
  "utf-8": "UTF-8",
  "utf-16le": "UTF-16 LE",
  "utf-16be": "UTF-16 BE",
}

export default function Client({ messages }: { messages: Messages }) {
  const [file, setFile] = useState<NfoFile>()
  const [encoding, setEncoding] = useState<NfoEncoding>("auto")
  const [issue, setIssue] = useState<string>()
  const request = useRef(0)
  const encodingId = useId()
  const error =
    issue ?? (file?.state === "failed" ? messages.invalidNfo : undefined)
  const decoded = useMemo(
    () =>
      file?.state === "ready"
        ? { ...decodeNfo(file.bytes, encoding), revision: file.revision }
        : undefined,
    [file, encoding]
  )

  async function open(next: File) {
    if (!/\.(nfo|diz)$/i.test(next.name)) {
      setIssue(messages.unsupportedFile)
      return
    }
    const revision = ++request.current
    const { name } = next
    setFile({ name, state: "reading" })
    setIssue(undefined)
    setEncoding("auto")
    let result: NfoFile
    try {
      const bytes = new Uint8Array(await next.arrayBuffer())
      result = { name, state: "ready", bytes, revision }
    } catch {
      result = { name, state: "failed" }
    }
    if (request.current === revision) setFile(result)
  }

  return (
    <div className="flex flex-col gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        accept=".nfo,.diz"
        formats=".nfo, .diz"
        icon={FileText}
        labels={{
          chooseFile: messages.chooseFile,
          changeFile: messages.replaceFile,
          dropHint: messages.dropFiles,
        }}
        onFile={(next) => void open(next)}
      />
      {file?.state === "reading" && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {messages.working}
        </p>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertDescription className="text-start">{error}</AlertDescription>
        </Alert>
      )}
      {decoded && (
        <ToolPanelCard>
          <ToolPanelCardContent className="min-w-0 gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor={encodingId} className="text-sm font-medium">
                  {messages.encoding}
                </label>
                <select
                  id={encodingId}
                  value={encoding}
                  className="min-h-11 max-w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:min-h-8"
                  onChange={(event) => {
                    setEncoding(event.currentTarget.value as NfoEncoding)
                    setIssue(undefined)
                  }}
                >
                  <option value="auto">
                    {encoding === "auto"
                      ? `${messages.auto} (${names[decoded.encoding]})`
                      : messages.auto}
                  </option>
                  {nfoEncodings.map((value) => (
                    <option key={value} value={value}>
                      {names[value]}
                    </option>
                  ))}
                </select>
              </div>
              <ToolCopyButton
                key={`${decoded.revision}:${encoding}`}
                value={decoded.text}
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                failedLabel={messages.operationFailed}
                size="default"
                className="h-auto min-h-11 max-w-full py-1.5 whitespace-normal sm:min-h-8"
              />
            </div>
            {decoded.text ? (
              <pre
                dir="ltr"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in the preview.
                tabIndex={0}
                role="region"
                aria-label={messages.documentBody}
                className="max-h-[65vh] min-h-28 overflow-auto rounded-md border bg-muted/30 p-4 text-left font-mono text-sm leading-none whitespace-pre [font-variant-ligatures:none] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {decoded.text}
              </pre>
            ) : (
              <p className="rounded-md border p-4 text-sm text-muted-foreground">
                {messages.empty}
              </p>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
