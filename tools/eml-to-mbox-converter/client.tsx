import { useEffect, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Mail, Mails } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { createMailbox } from "./archive"
import { exampleEmails } from "./example"
import type EnglishMessages from "./messages/en.json"

type Mailbox = Awaited<ReturnType<typeof createMailbox>>

export default function EmlToMbox({
  language,
  messages,
}: {
  language: string
  messages: typeof EnglishMessages
}) {
  const controller = useRef<AbortController | null>(null)
  const action = useRef<HTMLButtonElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [result, setResult] = useState<Mailbox | "working" | "failed" | null>(
    null
  )
  const working = result === "working"
  const archive = typeof result === "object" ? result : null
  const ready = archive && archive.count > 0
  const ActionIcon = ready ? Download : Mail
  const error =
    result === "failed"
      ? messages.failed
      : archive?.count === 0 && messages.noMessages

  useEffect(() => () => controller.current?.abort(), [])

  function reset() {
    controller.current?.abort()
    controller.current = null
    setResult(null)
  }

  function choose(selection: File[]) {
    reset()
    setFiles(selection)
  }

  async function convert() {
    const job = new AbortController()
    controller.current = job
    setResult("working")
    try {
      const mailbox = await createMailbox(files, job.signal)
      if (!job.signal.aborted) setResult(mailbox)
    } catch {
      if (!job.signal.aborted) setResult("failed")
    } finally {
      if (controller.current === job) controller.current = null
    }
  }

  function primaryAction() {
    if (ready) downloadBlob(archive.blob, "email-archive.mbox")
    else void convert()
  }

  function withCount(text: string, count: number) {
    return text.replace("{count}", count.toLocaleString(language))
  }

  return (
    <div className="grid min-w-0 gap-3">
      <FileDropPicker
        name={files.length ? withCount(messages.selected, files.length) : ""}
        accept=".eml,message/rfc822"
        formats=".eml"
        labels={messages}
        icon={Mails}
        example={{
          label: messages.example,
          onClick: () => choose(exampleEmails()),
        }}
        onFiles={choose}
      />
      {files.length > 0 && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                ref={action}
                type="button"
                size="lg"
                className="h-auto min-h-11 py-2 whitespace-normal aria-disabled:opacity-50"
                aria-disabled={working}
                onClick={working ? undefined : primaryAction}
              >
                <ActionIcon aria-hidden="true" data-icon="inline-start" />
                {ready ? messages.download : messages.convert}
              </Button>
              {working && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    reset()
                    action.current?.focus()
                  }}
                >
                  {messages.cancel}
                </Button>
              )}
              <p
                role="status"
                className="text-sm text-muted-foreground empty:hidden"
              >
                {working && messages.working}
                {ready && withCount(messages.converted, archive.count)}
              </p>
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            {archive && archive.skipped.length > 0 && (
              <div className="grid gap-1 rounded-lg bg-muted/40 p-3 text-sm">
                <p className="font-medium">
                  {withCount(messages.skipped, archive.skipped.length)}
                </p>
                <ul className="max-h-40 list-disc space-y-1 overflow-auto ps-5 text-muted-foreground">
                  {archive.skipped.map((name, index) => (
                    <li key={index} className="wrap-anywhere">
                      <bdi>{name}</bdi>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
