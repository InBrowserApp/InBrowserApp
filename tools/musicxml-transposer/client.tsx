import { useId, useState } from "react"
import { musicXmlExample } from "@workspace/score-export/musicxml-example"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, FileMusic } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { ScoreError, transposeMusicXml } from "./core/transpose"
import { readScore } from "./read-score"

import type { SubmitEvent } from "react"
import type englishMessages from "./messages/en.json"

const mime = "application/vnd.recordare.musicxml+xml"

export default function MusicXmlTransposer({
  messages,
}: {
  messages: typeof englishMessages
}) {
  const id = useId()
  const [file, setFile] = useState<File>()
  const [error, setError] = useState<ScoreError["code"]>()
  const [busy, setBusy] = useState(false)

  function select(next: File) {
    if (busy) return
    setFile(next)
    setError(undefined)
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file || busy) return
    const semitones = Number(new FormData(event.currentTarget).get("semitones"))
    setError(undefined)
    setBusy(true)
    try {
      const xml = transposeMusicXml(await readScore(file), semitones)
      const name = file.name.replace(/\.(musicxml|mxl|xml)$/i, "")
      const shift = semitones > 0 ? `+${semitones}` : String(semitones)
      downloadBlob(
        new Blob([xml], { type: mime }),
        `${name} (${shift}).musicxml`
      )
    } catch (error) {
      setError(error instanceof ScoreError ? error.code : "invalidScore")
    } finally {
      setBusy(false)
    }
  }

  return (
    <fieldset className="min-w-0 space-y-4" aria-busy={busy} disabled={busy}>
      <FileDropPicker
        name={file?.name ?? ""}
        accept={`.musicxml,.xml,.mxl,${mime},application/vnd.recordare.musicxml`}
        formats=".musicxml · .xml · .mxl"
        icon={FileMusic}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => select(musicXmlExample()),
        }}
        onFile={select}
      />
      <ToolPanelCard>
        <ToolPanelCardContent>
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
            onChange={() => setError(undefined)}
          >
            <div className="space-y-2">
              <Label htmlFor={id}>{messages.semitones}</Label>
              <Input
                id={id}
                name="semitones"
                type="number"
                dir="ltr"
                defaultValue={2}
                min={-24}
                max={24}
                step={1}
                required
                aria-describedby={id + "-hint"}
                className="w-28"
              />
              <p id={id + "-hint"} className="text-sm text-muted-foreground">
                {messages.hint}
              </p>
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {messages[error]}
              </p>
            )}
            <Button
              type="submit"
              disabled={!file}
              className="h-auto min-h-11 w-full py-2 whitespace-normal sm:w-auto"
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {busy ? messages.processing : messages.download}
            </Button>
          </form>
        </ToolPanelCardContent>
      </ToolPanelCard>
    </fieldset>
  )
}
