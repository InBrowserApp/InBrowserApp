import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ScanLine } from "@workspace/ui/icons"
import type { createModelViewport } from "@workspace/ui/model-viewport"
import type English from "./messages/en.json"

export function Preview({
  glb,
  name,
  messages: m,
}: {
  glb: Blob
  name: string
  messages: typeof English
}) {
  const host = useRef<HTMLDivElement>(null)
  const viewport = useRef<ReturnType<typeof createModelViewport>>(null)
  const [failed, setFailed] = useState<Blob>()

  useEffect(() => {
    const controller = new AbortController()
    let release: (() => void) | undefined
    async function open() {
      const [{ loadModel }, { createModelViewport }] = await Promise.all([
        import("@workspace/ui/model-viewer-loader"),
        import("@workspace/ui/model-viewport"),
      ])
      const model = await loadModel(
        [new File([glb], name, { type: glb.type })],
        "gltf",
        controller.signal
      )
      try {
        controller.signal.throwIfAborted()
        const view = createModelViewport(host.current!, model)
        viewport.current = view
        release = () => {
          view.dispose()
          model.dispose()
        }
      } catch (error) {
        model.dispose()
        throw error
      }
    }
    void open().catch(() => {
      if (!controller.signal.aborted) setFailed(glb)
    })
    return () => {
      controller.abort()
      release?.()
      viewport.current = null
    }
  }, [glb, name])

  if (failed === glb)
    return <p className="text-sm text-muted-foreground">{m.previewFailed}</p>

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between gap-2 border-b px-3 py-1">
        <h2 className="text-sm font-medium">{m.preview}</h2>
        <Button
          type="button"
          variant="ghost"
          className="min-h-11"
          onClick={() => viewport.current?.fit()}
        >
          <ScanLine data-icon="inline-start" aria-hidden="true" />
          {m.fit}
        </Button>
      </div>
      <div
        ref={host}
        role="region"
        aria-label={m.preview}
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The preview supports keyboard rotation.
        tabIndex={0}
        className="relative h-64 touch-none bg-muted/25 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:h-[24rem]"
        onKeyDown={(event) => {
          const step = Math.PI / 12
          const rotation = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
          }[event.key]
          if (!rotation) return
          event.preventDefault()
          viewport.current?.rotate(rotation[0]!, rotation[1]!)
        }}
      />
    </div>
  )
}
