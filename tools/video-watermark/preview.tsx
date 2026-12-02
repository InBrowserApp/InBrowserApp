import type { FrameSize } from "@workspace/local-media/frame"
import type { Placement } from "./geometry"
import type messages from "./messages/en.json"

export function WatermarkPreview({
  size,
  frameURL,
  logo,
  resultURL,
  messages: m,
}: {
  size: FrameSize
  frameURL: string
  logo?: Placement & { url: string; opacity: number }
  resultURL?: string | null
  messages: typeof messages
}) {
  const stage = {
    width: `min(100%, calc(var(--watermark-preview-height) * ${size.width / size.height}))`,
    aspectRatio: `${size.width} / ${size.height}`,
  }
  return (
    <div className="grid min-w-0 place-items-center overflow-hidden rounded-lg border bg-muted/25 p-3 [--watermark-preview-height:min(300px,42dvh)] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:[--watermark-preview-height:400px]">
      {resultURL ? (
        // oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview of user-provided media.
        <video
          src={resultURL}
          controls
          playsInline
          aria-label={m.preview}
          style={stage}
          className="rounded-md bg-black"
        />
      ) : (
        <div
          role="img"
          aria-label={m.frame}
          className="relative overflow-hidden"
          style={stage}
        >
          <img src={frameURL} alt="" className="absolute inset-0 size-full" />
          {logo && (
            <img
              src={logo.url}
              alt=""
              className="absolute"
              style={{
                width: `${(100 * logo.width) / size.width}%`,
                height: `${(100 * logo.height) / size.height}%`,
                left: `${(100 * logo.x) / size.width}%`,
                top: `${(100 * logo.y) / size.height}%`,
                opacity: logo.opacity,
              }}
            />
          )}
        </div>
      )}
    </div>
  )
}
