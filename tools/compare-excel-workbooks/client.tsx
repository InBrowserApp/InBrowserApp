import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Table2 } from "@workspace/ui/icons"
import { Report } from "./report"
import type { Messages } from "./types"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Inputs, Reply, Request } from "./worker"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [files, setFiles] = useState<Partial<Inputs>>({})
  const [reply, setReply] = useState<Reply>()
  const task = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )

  function select(next: Partial<Inputs>) {
    setReply(undefined)
    setFiles(next)
    const { original, updated } = next
    if (original && updated) {
      task.run({ original, updated, messages: m }, setReply, () =>
        setReply("failed")
      )
    } else {
      task.cancel()
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid items-start gap-4 md:grid-cols-2">
        {(["original", "updated"] as const).map((side) => {
          const file = files[side]
          return (
            <div key={side} className="grid min-w-0 gap-2">
              {file && <h2 className="text-sm font-medium">{m[side]}</h2>}
              <FileDropPicker
                icon={Table2}
                name={
                  file === "example"
                    ? side === "original"
                      ? "Budget.xlsx"
                      : "Budget-v2.xlsx"
                    : (file?.name ?? "")
                }
                formats="XLSX · XLSM"
                accept=".xlsx,.xlsm"
                labels={{
                  chooseFile: m[side],
                  changeFile: m.change,
                  dropHint: m.drop,
                }}
                onFile={(input) =>
                  select({
                    ...(file === "example" ? {} : files),
                    [side]: input,
                  })
                }
              />
              {reply === side && (
                <p role="alert" className="text-sm text-destructive">
                  {m.invalid}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {!files.original && !files.updated && (
        <Button
          className="h-auto min-h-11 justify-self-center whitespace-normal sm:min-h-9"
          variant="outline"
          onClick={() => select({ original: "example", updated: "example" })}
        >
          {m.example}
        </Button>
      )}
      <p className="text-sm text-muted-foreground">
        {m.matchedBy} {m.privacy}
      </p>
      {reply === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
      {files.original && files.updated && reply === undefined && (
        <p role="status" className="text-sm">
          {m.reading}
        </p>
      )}
      {typeof reply === "object" &&
        (reply.differences.length ? (
          <Report {...reply} messages={m} lang={lang} />
        ) : (
          <p role="status">{m.same}</p>
        ))}
    </div>
  )
}
