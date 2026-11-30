import { useEffect, useRef, useState } from "react"
import { convertDwg } from "@workspace/dwg-conversion"
import { exampleDwg } from "@workspace/dwg-conversion/example"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Ruler } from "@workspace/ui/icons"
import type English from "./messages/en.json"

type Conversion =
  | { kind: "working" | "failed"; name: string }
  | { kind: "ready"; name: string; output: File }

export default function DwgToDxf({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const active = useRef<AbortController>(null)
  const [conversion, setConversion] = useState<Conversion>()

  useEffect(() => () => active.current?.abort(), [])

  async function run(file?: File) {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    const { signal } = controller
    let name = file?.name ?? ""
    setConversion({ kind: "working", name })

    try {
      const input = file ?? (await exampleDwg())
      name = input.name
      const output = await convertDwg(input, signal)
      if (!signal.aborted) setConversion({ kind: "ready", name, output })
    } catch {
      if (!signal.aborted) setConversion({ kind: "failed", name })
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <p role="status" className="sr-only">
        {conversion?.kind === "working" && m.working}
        {conversion?.kind === "ready" && m.ready}
      </p>
      <FileDropPicker
        name={conversion?.name ?? ""}
        accept=".dwg"
        formats=".dwg"
        icon={Ruler}
        labels={m}
        example={{ label: m.example, onClick: () => void run() }}
        onFile={(file) => void run(file)}
      />
      {conversion?.kind === "working" && (
        <p className="flex items-center gap-2 text-sm">
          <Spinner aria-hidden="true" /> {m.working}
        </p>
      )}
      {conversion?.kind === "failed" && (
        <Alert variant="destructive">
          <AlertDescription>{m.failed}</AlertDescription>
        </Alert>
      )}
      {conversion?.kind === "ready" && (
        <ToolPanelCard>
          <ToolPanelCardContent className="flex flex-row flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-sm text-muted-foreground">{m.ready}</p>
              <p className="font-medium wrap-anywhere">
                <bdi>{conversion.output.name}</bdi>
              </p>
              <p className="text-sm text-muted-foreground">
                {new Intl.NumberFormat(lang, {
                  style: "unit",
                  unit: "kilobyte",
                  maximumFractionDigits: 1,
                }).format(conversion.output.size / 1000)}
              </p>
            </div>
            <DocumentDownload
              file={conversion.output}
              filename={conversion.output.name}
              label={m.download}
              focusOnReady
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
