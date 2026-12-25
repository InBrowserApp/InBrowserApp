import { useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, FileText, Folder, X } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { exportCsv, inventory } from "./core/list"
import type EnglishMessages from "./messages/en.json"

const action = "h-auto min-h-10 max-w-full py-2 whitespace-normal"

export default function FileListGenerator({
  language,
  messages: m,
}: {
  language: string
  messages: typeof EnglishMessages
}) {
  const picker = useRef<HTMLButtonElement>(null)
  const folder = useRef<HTMLInputElement>(null)
  const files = useRef<HTMLInputElement>(null)
  const [result, setResult] = useState<{
    root: string | undefined
    rows: ReturnType<typeof inventory>
  }>()
  const rows = result?.rows
  const [empty, setEmpty] = useState(false)
  const [namesOnly, setNamesOnly] = useState(false)
  const nested = rows?.some((row) => row.path !== row.name)
  const text = useMemo(
    () =>
      rows
        ?.map((row) =>
          (namesOnly ? row.name : row.path)
            .replaceAll("\\", "\\\\")
            .replaceAll("\r", "\\r")
            .replaceAll("\n", "\\n")
        )
        .join("\n") ?? "",
    [rows, namesOnly]
  )

  function select(input: HTMLInputElement) {
    const selection = Array.from(input.files ?? [])
    input.value = ""
    setEmpty(!selection.length)
    if (selection.length) {
      setResult({
        root: selection[0]?.webkitRelativePath?.split("/")[0],
        rows: inventory(selection, language),
      })
      setNamesOnly(false)
    }
  }

  function saveCsv(rows: ReturnType<typeof inventory>) {
    const csv = exportCsv(rows, [m.path, m.name, m.bytes, m.modified])
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "file-list.csv"
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <input
          ref={folder}
          type="file"
          hidden
          {...{ webkitdirectory: "" }}
          aria-label={m.folder}
          onChange={(e) => select(e.currentTarget)}
        />
        <input
          ref={files}
          type="file"
          hidden
          multiple
          aria-label={m.files}
          onChange={(e) => select(e.currentTarget)}
        />
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Button
            ref={picker}
            className={action}
            onClick={() => folder.current?.click()}
          >
            <Folder aria-hidden="true" />
            {m.folder}
          </Button>
          <Button
            className={action}
            variant="outline"
            onClick={() => files.current?.click()}
          >
            <FileText aria-hidden="true" />
            {m.files}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {empty && (
          <p role="alert" className="text-sm text-destructive">
            {m.empty}
          </p>
        )}
        {rows && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm">
              <p role="status" className="font-medium wrap-anywhere">
                {result.root && (
                  <>
                    <bdi>{result.root}</bdi> ·{" "}
                  </>
                )}
                {m.count.replace(
                  "{count}",
                  rows.length.toLocaleString(language)
                )}
              </p>

              <Button
                variant="ghost"
                className={action}
                onClick={() => {
                  setResult(undefined)
                  setEmpty(false)
                  picker.current?.focus()
                }}
              >
                <X aria-hidden="true" />
                {m.clear}
              </Button>
            </div>
            {nested && (
              <label className="flex items-center gap-2">
                <Checkbox
                  checked={namesOnly}
                  onCheckedChange={(v) => setNamesOnly(v === true)}
                />
                {m.namesOnly}
              </label>
            )}
            <Textarea
              readOnly
              aria-label={m.list}
              dir="ltr"
              value={text}
              className="max-h-80 min-h-32 font-mono"
            />
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <ToolCopyButton
                key={text}
                value={text}
                variant="default"
                size="default"
                className={action + " col-span-2"}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button
                variant="outline"
                className={action}
                onClick={() =>
                  downloadBlob(
                    new Blob([text], { type: "text/plain;charset=utf-8" }),
                    "file-list.txt"
                  )
                }
              >
                <Download aria-hidden="true" />
                {m.text}
              </Button>
              <Button
                variant="outline"
                className={action}
                onClick={() => saveCsv(rows)}
              >
                <Download aria-hidden="true" />
                {m.csv}
              </Button>
            </div>
          </>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
