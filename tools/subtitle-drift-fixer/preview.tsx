import { clock, plainText } from "@workspace/subtitles"
import type { readTimedSubtitle, retimeSubtitle } from "@workspace/subtitles"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type englishMessages from "./messages/en.json"

type Result = ReturnType<typeof retimeSubtitle>

export function TimingPreview({
  result,
  format,
  name,
  messages: m,
}: {
  result: Result
  format: ReturnType<typeof readTimedSubtitle>["format"]
  name: string
  messages: typeof englishMessages
}) {
  const { cues, output, clipped } = result
  const omitted = cues.length > 4
  const preview = omitted ? [...cues.slice(0, 2), ...cues.slice(-2)] : cues
  function download() {
    const mime =
      format === "vtt" ? "text/vtt;charset=utf-8" : "text/plain;charset=utf-8"
    const basename = name.replace(/\.[^.]+$/, "") || "subtitles"
    downloadBlob(
      new Blob([output], { type: mime }),
      `${basename}-synced.${format}`
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading font-medium">{m.preview}</h2>
          <Button type="button" className="min-h-11" onClick={download}>
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download.replace(
              "{format}",
              format === "vtt" ? "WebVTT" : "SRT"
            )}
          </Button>
        </div>
        {clipped && (
          <Alert>
            <AlertDescription>{m.clipped}</AlertDescription>
          </Alert>
        )}
        <ol className="divide-y rounded-lg border">
          {preview.map(({ source, start, end }, index) => (
            <li key={index} className="grid gap-2 px-3 py-2.5">
              <p dir="auto" className="line-clamp-2 text-sm wrap-anywhere">
                {plainText(source.text)}
              </p>
              <dl className="grid gap-2 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">{m.before}</dt>
                  <dd className="font-mono wrap-anywhere">
                    <bdi dir="ltr">
                      {clock(source.start)} – {clock(source.end)}
                    </bdi>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{m.after}</dt>
                  <dd className="font-mono wrap-anywhere">
                    <bdi dir="ltr">
                      {clock(start)} – {clock(end)}
                    </bdi>
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        {omitted && (
          <p className="text-xs text-muted-foreground">{m.previewLimit}</p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
