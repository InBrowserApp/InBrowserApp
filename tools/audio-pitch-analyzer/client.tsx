import { useEffect, useRef, useState } from "react"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { LoaderCircle, Mic, Square } from "@workspace/ui/icons"
import { sampleRate, type PitchContour } from "./core/contour"
import { exampleAudio } from "./example"
import PitchPanel from "./pitch-panel"
import { useMicrophone } from "./use-microphone"

import type english from "./messages/en.json"

type State = { file: File; contour?: PitchContour; unreadable?: true }

function strongestChannel(audio: AudioBuffer) {
  let samples = audio.getChannelData(0)
  if (audio.numberOfChannels === 1) return samples.slice()

  let strongest = -1
  for (let index = 0; index < audio.numberOfChannels; index++) {
    const channel = audio.getChannelData(index)
    let energy = 0
    for (const sample of channel) energy += sample * sample
    if (energy > strongest) {
      strongest = energy
      samples = channel
    }
  }
  return samples.slice()
}

export default function RecordingPitchAnalyzer({
  messages: m,
  lang,
}: {
  messages: typeof english
  lang: string
}) {
  const current = useRef<Worker>(null)
  const [analysis, setAnalysis] = useState<State>()
  const [micError, setMicError] = useState(false)
  const microphone = useMicrophone(
    (file) => void open(file),
    () => setMicError(true)
  )
  const capturing = microphone.status !== "idle"
  const recording = microphone.status === "recording"

  useEffect(
    () => () => {
      current.current?.terminate()
      current.current = null
    },
    []
  )

  async function open(file: File) {
    current.current?.terminate()
    current.current = null
    setMicError(false)
    setAnalysis({ file })
    let job: Worker | null = null

    function finish(result: State) {
      if (current.current !== job) return
      job?.terminate()
      current.current = null
      setAnalysis(result)
    }

    try {
      job = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      current.current = job
      job.onmessage = ({ data }: MessageEvent<PitchContour>) =>
        finish({ file, contour: data })
      job.onerror = () => finish({ file, unreadable: true })

      const bytes = await file.arrayBuffer()
      if (current.current !== job) return
      const context = new OfflineAudioContext(1, 1, sampleRate)
      const audio = await context.decodeAudioData(bytes)
      if (current.current !== job) return
      const samples = strongestChannel(audio)
      job.postMessage(samples, [samples.buffer])
    } catch {
      finish({ file, unreadable: true })
    }
  }

  function openFromPicker(file: File) {
    if (recording) return
    microphone.cancel()
    void open(file)
  }

  return (
    <div className="space-y-4">
      <fieldset disabled={recording} className="min-w-0">
        <AudioFilePicker
          name={analysis?.file.name ?? ""}
          labels={m}
          example={{
            label: m.example,
            onClick: () => openFromPicker(exampleAudio()),
          }}
          onFile={openFromPicker}
        />
      </fieldset>
      <div className="flex flex-wrap items-center gap-3">
        {recording ? (
          <Button type="button" className="min-h-11" onClick={microphone.stop}>
            <Square aria-hidden="true" data-icon="inline-start" />
            {m.stop}
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-11 whitespace-normal"
            disabled={capturing}
            onClick={() => {
              setMicError(false)
              void microphone.start()
            }}
          >
            <Mic aria-hidden="true" data-icon="inline-start" />
            {microphone.status === "starting" ? m.starting : m.record}
          </Button>
        )}
        {recording && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.recording}
          </p>
        )}
        {analysis && !analysis.contour && !analysis.unreadable && (
          <p
            role="status"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <LoaderCircle
              aria-hidden="true"
              className="size-4 motion-safe:animate-spin"
            />
            {m.analyzing}
          </p>
        )}
      </div>
      {micError && (
        <p role="alert" className="text-sm text-destructive">
          {m.micError}
        </p>
      )}
      {analysis?.unreadable && (
        <p role="alert" className="text-sm text-destructive">
          {m.unreadable}
        </p>
      )}
      {!capturing && analysis?.contour && (
        <PitchPanel
          file={analysis.file}
          contour={analysis.contour}
          lang={lang}
          messages={m}
        />
      )}
    </div>
  )
}
