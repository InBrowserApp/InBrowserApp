import { useEffect, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileCheck, Mail } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sampleEmail } from "./sample"
import type messages from "./messages/en.json"
import type { Reply } from "./worker"

type Job = { file: File } & (Reply | { kind: "converting" })

export default function Client({ messages: m }: { messages: typeof messages }) {
  const [job, setJob] = useState<Job | null>(null)
  const busyFile = job?.kind === "converting" ? job.file : undefined

  function choose(file: File) {
    setJob({ file, kind: "converting" })
  }

  useEffect(() => {
    if (!busyFile) return
    const file = busyFile
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    })
    function update(reply: Reply) {
      setJob((current) =>
        current?.file === file ? { file, ...reply } : current
      )
    }
    worker.onmessage = ({ data }: MessageEvent<Reply>) => update(data)
    worker.onerror = () => update({ kind: "failed" })
    worker.postMessage(file)
    return () => worker.terminate()
  }, [busyFile])

  return (
    <div className="grid gap-3">
      <p role="status" className="sr-only">
        {job?.kind === "converting"
          ? m.converting
          : job?.kind === "ready"
            ? m.ready
            : ""}
      </p>
      <FileDropPicker
        name={job?.file.name ?? ""}
        accept=".msg,.emlx"
        formats=".msg, .emlx"
        icon={Mail}
        labels={m}
        example={{ label: m.sample, onClick: () => choose(sampleEmail()) }}
        onFile={choose}
      />
      {job?.kind === "converting" ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="flex-row flex-wrap items-center justify-between gap-3">
            <p aria-hidden="true" className="flex items-center gap-2 text-sm">
              <Spinner aria-hidden="true" />
              {m.converting}
            </p>
            <Button variant="outline" onClick={() => setJob(null)}>
              {m.cancel}
            </Button>
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : job?.kind === "ready" ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="flex-row flex-wrap items-center justify-between gap-4">
            <p
              className="flex items-center gap-3 font-medium"
              aria-hidden="true"
            >
              <FileCheck className="size-5 shrink-0" />
              {m.ready}
            </p>
            <Button
              className="min-h-11 w-full sm:w-auto"
              onClick={() =>
                downloadBlob(
                  job.eml,
                  `${job.file.name.replace(/\.(?:msg|emlx)$/i, "") || "email"}.eml`
                )
              }
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download}
            </Button>
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : job ? (
        <Alert variant="destructive">
          <AlertDescription>{m[job.kind]}</AlertDescription>
        </Alert>
      ) : null}
    </div>
  )
}
