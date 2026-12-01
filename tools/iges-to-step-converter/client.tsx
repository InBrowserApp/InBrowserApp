import { useState } from "react"
import { readIgesExample } from "@workspace/model-mesh/iges-example"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Box } from "@workspace/ui/icons"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import type English from "./messages/en.json"

async function example() {
  return new File([await readIgesExample()], "stepped-part.igs", {
    type: "model/iges",
  })
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const [name, setName] = useState("")
  const { result, status, run } = useMeshWorker<Blob>(
    example,
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const output = status ? undefined : result
  const filename =
    (output?.file.name.replace(/\.(igs|iges)$/i, "") || "model") + ".step"

  function open(file?: File) {
    setName(file?.name ?? "")
    void run(file)
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name || output?.file.name || ""}
        accept=".igs,.iges,model/iges"
        formats=".igs · .iges"
        icon={Box}
        labels={m}
        example={{ label: m.example, onClick: () => open() }}
        onFile={open}
      />
      <p
        role="status"
        className={
          status === "working" ? "flex items-center gap-2 text-sm" : "sr-only"
        }
      >
        {status === "working" && (
          <>
            <Spinner aria-hidden="true" />
            {m.working}
          </>
        )}
      </p>
      {status === "failed" && (
        <Alert variant="destructive">
          <AlertDescription>{m.failed}</AlertDescription>
        </Alert>
      )}
      {output && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 [&>a]:min-h-11">
          <div className="flex min-w-0 flex-1 basis-56 items-start gap-3">
            <Box
              className="mt-1 size-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p role="status" className="text-sm text-muted-foreground">
                {m.ready}
              </p>
              <p className="font-medium wrap-anywhere">
                <bdi>{filename}</bdi>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                <bdi>{fileSizeFormatter(lang)(output.data.size)}</bdi>
                {" · "}
                {m.units}
              </p>
            </div>
          </div>
          <DocumentDownload
            file={output.data}
            filename={filename}
            label={m.download}
            focusOnReady
          />
        </div>
      )}
    </div>
  )
}
