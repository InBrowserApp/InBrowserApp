import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Eraser, Phone } from "@workspace/ui/icons"
import History from "./history"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/calls"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function AndroidCallLogViewer({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  function sample() {
    button.current?.focus()
    open(
      new File(
        [
          `<calls count="4">
    <call date="1780390800000" number="+12025550123" contact_name="Sam" type="2" duration="90" presentation="1"/>
    <call date="1780393800000" number="+12025550123" contact_name="Sam" type="2" duration="45" presentation="1"/>
    <call date="1780394400000" number="020 7946 0142" contact_name="Alex" type="1" duration="253" presentation="1"/>
    <call date="1780401900000" number="+12025550123" contact_name="Sam" type="3" duration="0" presentation="1"/>
    </calls>`,
        ],
        "calls-example.xml"
      )
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        compactName
        labels={m}
        buttonRef={button}
        icon={Phone}
        accept=".xml,application/xml,text/xml"
        formats="XML · UTF-8 · 32 MiB"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {name && (
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!result ? (
              <p role="status">{m.busy}</p>
            ) : "error" in result ? (
              <p role="alert" className="text-destructive">
                {m[result.error]}
              </p>
            ) : (
              <h2 className="font-medium">{m.search}</h2>
            )}
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                cancel()
                setName("")
                setResult(undefined)
                button.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          {result && "calls" in result && (
            <History calls={result.calls} lang={lang} m={m} />
          )}
        </section>
      )}
    </div>
  )
}
