import { useEffect, useRef, useState } from "react"

type Session = { stream?: MediaStream; recorder?: MediaRecorder }
type Status = "idle" | "starting" | "recording"

function stopStream(stream?: MediaStream) {
  stream?.getTracks().forEach((track) => track.stop())
}

function release(active: { current: Session | null }) {
  const stream = active.current?.stream
  active.current = null
  stopStream(stream)
}

export function useMicrophone(
  onFile: (file: File) => void,
  onError: () => void
) {
  const active = useRef<Session>(null)
  const [status, setStatus] = useState<Status>("idle")

  useEffect(() => () => release(active), [])

  function cancel() {
    release(active)
    setStatus("idle")
  }

  async function start() {
    if (active.current) return
    const session: Session = {}
    active.current = session
    setStatus("starting")

    function finish() {
      if (active.current !== session) return false
      cancel()
      return true
    }

    function fail() {
      if (finish()) onError()
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false,
        },
      })
      if (active.current !== session) {
        stopStream(stream)
        return
      }
      session.stream = stream

      const recorder = new MediaRecorder(stream)
      session.recorder = recorder
      const chunks: Blob[] = []
      recorder.ondataavailable = ({ data }) => {
        if (data.size) chunks.push(data)
      }
      recorder.onerror = fail
      recorder.onstop = () => {
        if (!finish()) return
        const mime = recorder.mimeType
        const extension = mime.includes("ogg")
          ? "ogg"
          : mime.includes("mp4")
            ? "m4a"
            : "webm"
        onFile(new File(chunks, `Recording.${extension}`, { type: mime }))
      }
      recorder.start()
      setStatus("recording")
    } catch {
      fail()
    }
  }

  function stop() {
    const recorder = active.current?.recorder
    if (recorder?.state === "recording") recorder.stop()
  }

  return { status, start, stop, cancel }
}
