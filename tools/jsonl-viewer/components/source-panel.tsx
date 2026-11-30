import { useId, useState } from "react"

import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Eraser,
  FileJson2,
  LoaderCircle,
  Shield,
  Sparkles,
  TriangleAlert,
} from "@workspace/ui/icons"

import type Messages from "../messages/en.json"

type SourcePanelProps = {
  messages: typeof Messages
  text: string
  filename?: string
  status: "idle" | "reading" | "error"
  onText: (text: string) => void
  onExample: () => void
  onFile: (file: File) => void
}

export function SourcePanel({
  messages: m,
  text,
  filename,
  status,
  onText,
  onExample,
  onFile,
}: SourcePanelProps) {
  const headingId = useId()
  const dropId = useId()
  const [dragging, setDragging] = useState(false)
  const hasSource = !!filename || !!text

  return (
    <Card
      role="region"
      aria-labelledby={headingId}
      className="relative min-w-0"
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={(event) => {
        const target = event.relatedTarget
        if (!(target instanceof Node && event.currentTarget.contains(target))) {
          setDragging(false)
        }
      }}
      onDrop={(event) => {
        setDragging(false)
        const file = event.dataTransfer.files[0]
        if (!file) return
        event.preventDefault()
        onFile(file)
      }}
    >
      <CardHeader>
        <CardTitle id={headingId} role="heading" aria-level={2}>
          {m.source}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToolOpenTextFile accept="" label={m.openFile} onFile={onFile} />
          {hasSource || status !== "idle" ? (
            <Button type="button" variant="ghost" onClick={() => onText("")}>
              <Eraser aria-hidden="true" data-icon="inline-start" />
              {m.clear}
            </Button>
          ) : (
            <Button type="button" variant="ghost" onClick={onExample}>
              <Sparkles aria-hidden="true" data-icon="inline-start" />
              {m.example}
            </Button>
          )}
        </div>
        {filename ? (
          <div className="flex min-h-24 items-center gap-3 rounded-lg border border-border bg-muted/40 p-4">
            <FileJson2
              aria-hidden="true"
              className="size-5 shrink-0 text-muted-foreground"
            />
            <bdi className="min-w-0 font-medium wrap-anywhere">{filename}</bdi>
          </div>
        ) : (
          <Textarea
            aria-label={m.paste}
            aria-describedby={dropId}
            placeholder={m.paste}
            value={text}
            onChange={(event) => onText(event.currentTarget.value)}
            dir="ltr"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            wrap="off"
            className="h-36 resize-y font-mono leading-6 placeholder:text-start lg:h-64 rtl:placeholder:text-right"
          />
        )}
        <p id={dropId} className="text-sm text-muted-foreground">
          {m.drop}
        </p>
        {status === "reading" && (
          <p
            role="status"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
            {m.reading}
          </p>
        )}
        {status === "error" && (
          <p
            role="alert"
            className="flex items-center gap-2 text-sm text-destructive"
          >
            <TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
            {m.readError}
          </p>
        )}
      </CardContent>
      <CardFooter className="gap-2 py-3 text-xs text-muted-foreground">
        <Shield aria-hidden="true" className="size-4 shrink-0" />
        {m.private}
      </CardFooter>
      {dragging && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center rounded-xl border-2 border-dashed border-primary bg-background/95 p-4 text-center font-medium">
          {m.releaseFile}
        </div>
      )}
    </Card>
  )
}
