import { useEffect, useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { FileMergePanel } from "@workspace/ui/components/tool/file-merge-panel"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import {
  ArrowDown,
  ArrowUp,
  Download,
  FileArchive,
  ImageIcon,
  Merge,
  Split,
} from "@workspace/ui/icons"

import { selectedPages } from "./core/pages"
import { mergeExamples, splitExample } from "./example"
import type EnglishMessages from "./messages/en.json"
import { JobStatus, pageCounts, useTiffDownload } from "./tasks"

type Messages = typeof EnglishMessages
type Panel = { messages: Messages; lang: string }
type QueueItem = { id: number; file: File; count?: number | "unreadable" }
const accept = ".tif,.tiff,image/tiff"
const formats = ".tif · .tiff"
const pageRangeExample = "1, 3–5"

function MergeScans({ messages, lang }: Panel) {
  const nextId = useRef(0)
  const [files, setFiles] = useState<QueueItem[]>([])
  const job = useTiffDownload()

  async function add(selected: File[]) {
    job.clear()
    const entries = selected.map((file) => ({ id: nextId.current++, file }))
    setFiles((items) => [...items, ...entries])
    const counts = await pageCounts(selected)
    const indexed = new Map(
      entries.map(({ id }, index) => [
        id,
        counts[index] || ("unreadable" as const),
      ])
    )
    setFiles((items) =>
      items.map((item) => {
        const count = indexed.get(item.id)
        return count === undefined ? item : { ...item, count }
      })
    )
  }

  function move(index: number, offset: number) {
    job.clear()
    setFiles((items) => {
      const ordered = [...items]
      const destination = index + offset
      ;[ordered[index], ordered[destination]] = [
        ordered[destination]!,
        ordered[index]!,
      ]
      return ordered
    })
  }

  return (
    <FileMergePanel
      lang={lang}
      accept={accept}
      formats={formats}
      icon={ImageIcon}
      messages={messages}
      files={files.map(({ id, file, count }) => ({
        id,
        name: file.name,
        count,
      }))}
      onAdd={add}
      onRemove={(id) => {
        job.clear()
        setFiles((items) => items.filter((item) => item.id !== id))
      }}
      sample={mergeExamples}
      fileActions={(_, index) => (
        <div className="flex shrink-0 gap-0.5">
          {[
            { offset: -1, Icon: ArrowUp, label: messages.moveUp },
            { offset: 1, Icon: ArrowDown, label: messages.moveDown },
          ].map(({ offset, Icon, label }) => (
            <Button
              key={offset}
              type="button"
              variant="ghost"
              size="icon"
              className="size-9 sm:size-8"
              aria-label={label.replace(
                "{name}",
                () => files[index]!.file.name
              )}
              disabled={!files[index + offset]}
              onClick={() => move(index, offset)}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
        </div>
      )}
    >
      {files.length > 0 && (
        <Button
          type="button"
          className="h-auto min-h-11 self-start py-2 whitespace-normal"
          disabled={
            job.busy ||
            files.length < 2 ||
            files.some(({ count }) => typeof count !== "number")
          }
          onClick={() =>
            job.download(
              { kind: "merge", files: files.map(({ file }) => file) },
              "merged.tif"
            )
          }
        >
          <Download aria-hidden="true" data-icon="inline-start" />
          {messages.mergeDownload}
        </Button>
      )}
      <JobStatus messages={messages} job={job} />
    </FileMergePanel>
  )
}

function SplitScan({ messages, lang }: Panel) {
  const input = useId()
  const inspection = useRef<AbortController>(null)
  const [selection, setSelection] = useState<{ file: File; count?: number }>()
  const [range, setRange] = useState("")
  const job = useTiffDownload()
  const count = selection?.count
  const pages = count ? selectedPages(range, count) : null
  const [rangeHelpStart, rangeHelpEnd] = messages.rangeHelp.split("{example}")

  useEffect(() => () => inspection.current?.abort(), [])

  async function open(file: File) {
    inspection.current?.abort()
    const controller = new AbortController()
    inspection.current = controller
    job.clear()
    setSelection({ file })
    setRange("")
    const [total] = await pageCounts([file], controller.signal)
    if (!controller.signal.aborted) {
      inspection.current = null
      setSelection({ file, count: total })
    }
  }

  function download(separate: boolean) {
    if (!selection || !pages) return
    const stem = selection.file.name.replace(/\.tiff?$/i, "") || "scan"
    void job.download(
      { kind: "extract", file: selection.file, pages, separate },
      `${stem}-pages.${separate ? "zip" : "tif"}`
    )
  }

  return (
    <div className="grid gap-3">
      <FileDropPicker
        name={selection?.file.name ?? ""}
        accept={accept}
        formats={formats}
        icon={ImageIcon}
        labels={messages}
        onFile={open}
        example={{
          label: messages.splitExample,
          onClick: () => open(splitExample()),
        }}
      />
      {selection && count === undefined && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.reading}
        </p>
      )}
      {count === 0 && (
        <p role="alert" className="text-sm text-destructive">
          {messages.unreadable}
        </p>
      )}
      {count ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="grid gap-2">
              <Label htmlFor={input}>{messages.pages}</Label>
              <Input
                id={input}
                dir="ltr"
                className="max-w-sm"
                placeholder={pageRangeExample}
                aria-describedby={
                  pages ? `${input}-help` : `${input}-help ${input}-error`
                }
                aria-invalid={!pages}
                value={range}
                onChange={(event) => {
                  setRange(event.target.value)
                  job.clear()
                }}
              />
              <p id={`${input}-help`} className="text-sm text-muted-foreground">
                {rangeHelpStart}
                <bdi dir="ltr" className="whitespace-nowrap">
                  {pageRangeExample}
                </bdi>
                {rangeHelpEnd}
              </p>
              <p className="text-sm text-muted-foreground">
                {messages.fileItems} · {count.toLocaleString(lang)}
              </p>
              {!pages && (
                <p id={`${input}-error`} className="text-sm text-destructive">
                  {messages.rangeError.replace(
                    "{count}",
                    count.toLocaleString(lang)
                  )}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                className="h-auto min-h-11 max-w-full py-2 whitespace-normal"
                disabled={job.busy || !pages}
                onClick={() => download(false)}
              >
                <Download aria-hidden="true" data-icon="inline-start" />
                {messages.extractDownload}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto min-h-11 max-w-full py-2 whitespace-normal"
                disabled={job.busy || !pages}
                onClick={() => download(true)}
              >
                <FileArchive aria-hidden="true" data-icon="inline-start" />
                {messages.splitDownload}
              </Button>
            </div>
            <JobStatus messages={messages} job={job} />
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : null}
    </div>
  )
}

export default function TiffMergerSplitter({ messages, lang }: Panel) {
  return (
    <Tabs
      defaultValue="merge"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="gap-3"
    >
      <TabsList className="min-h-10 w-full max-w-lg items-stretch group-data-[orientation=horizontal]/tabs:h-auto">
        <TabsTrigger
          value="merge"
          className="h-auto min-h-9 py-1.5 whitespace-normal"
        >
          <Merge aria-hidden="true" data-icon="inline-start" />
          {messages.merge}
        </TabsTrigger>
        <TabsTrigger
          value="split"
          className="h-auto min-h-9 py-1.5 whitespace-normal"
        >
          <Split aria-hidden="true" data-icon="inline-start" />
          {messages.split}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="merge"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <MergeScans messages={messages} lang={lang} />
      </TabsContent>
      <TabsContent
        value="split"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <SplitScan messages={messages} lang={lang} />
      </TabsContent>
    </Tabs>
  )
}
