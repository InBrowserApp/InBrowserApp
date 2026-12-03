import { useState } from "react"
import { ApngPreview } from "@workspace/ui/components/tool/apng-preview"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { FileCheck, LoaderCircle } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Inspection } from "./core/inspection"
import type { Messages } from "./messages"
import { StickerCheck } from "./sticker-check"
import type { Reply } from "./worker"

export default function LineStickerChecker({
  lang,
  guide,
  compressorPath,
  messages: m,
}: {
  lang: string
  guide: string
  compressorPath: string
  messages: Messages
}) {
  const [result, setResult] = useState<{ file: File; info: Inspection }>()
  const [status, setStatus] = useState<"checking" | "invalid">()
  const task = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )

  function check(file: File) {
    setStatus("checking")
    task.run(
      file,
      (info) => {
        if (info === null) {
          setStatus("invalid")
          return
        }
        setResult({ file, info })
        setStatus(undefined)
      },
      () => setStatus("invalid")
    )
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={result?.file.name ?? ""}
        compactName
        accept=".png,.apng,image/png,image/apng"
        formats=".png · .apng"
        icon={FileCheck}
        labels={m}
        onFile={check}
      />
      {status === "checking" && (
        <p role="status" className="flex items-center gap-2 text-sm">
          <LoaderCircle
            className="size-4 motion-safe:animate-spin"
            aria-hidden="true"
          />
          {m.checking}
        </p>
      )}
      {status === "invalid" && (
        <p role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {result && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
          <StickerCheck
            info={result.info}
            bytes={result.file.size}
            name={result.file.name}
            lang={lang}
            guide={guide}
            compressorPath={compressorPath}
            messages={m}
          />
          <ApngPreview
            animation={result.file}
            poster={result.info.poster}
            labels={m}
          />
        </div>
      )}
    </div>
  )
}
