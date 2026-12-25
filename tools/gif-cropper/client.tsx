import { useId, useState } from "react"
import { useGifTransform } from "@workspace/ui/components/tool/gif-transform"
import { Preview } from "@workspace/ui/components/tool/animation-maker/preview"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ImageCrop } from "@workspace/ui/components/ui/image-crop"
import {
  centered,
  rectangle,
  percent,
  selection,
  type Fields,
} from "./core/crop"
import type english from "./messages/en.json"

const keys = ["x", "y", "width", "height"] as const

export type Messages = typeof english
export default function GifCropper({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [fields, setFields] = useState<Fields>({
    x: "",
    y: "",
    width: "",
    height: "",
  })
  const { source, result, url, preview, busy, clearResult, run, picker } =
    useGifTransform(m, (info) => setFields(centered(info)))
  const size = source && rectangle(source.info, fields, lang)
  const same =
    source &&
    typeof size === "object" &&
    size.width === source.info.width &&
    size.height === source.info.height
  function change(next: Fields) {
    if (keys.every((key) => next[key] === fields[key])) return
    setFields(next)
    clearResult()
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
      {picker}
      {source && source.info.width * source.info.height === 1 ? (
        <p role="alert" className="text-sm text-destructive">
          <bdi>1 × 1 px</bdi> · {m.failed}
        </p>
      ) : (
        source && (
          <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <section className="grid min-w-0 grid-rows-[auto_1fr] gap-3 rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">{m.original}</h2>
                <bdi dir="ltr" className="text-sm text-muted-foreground">
                  {source.info.width} × {source.info.height} px
                </bdi>
              </div>
              <div
                dir="ltr"
                className="flex min-h-36 min-w-0 items-center justify-center rounded-lg bg-muted/50 p-3"
              >
                {url && (
                  <ImageCrop
                    disabled={busy}
                    keepSelection
                    ruleOfThirds
                    crop={
                      typeof size === "object"
                        ? percent(source.info, size)
                        : undefined
                    }
                    onChange={(_, next) => change(selection(source.info, next))}
                    ariaLabels={{
                      cropArea: m.cropArea,
                      nwDragHandle: m.cropHandle,
                      nDragHandle: m.cropHandle,
                      neDragHandle: m.cropHandle,
                      eDragHandle: m.cropHandle,
                      seDragHandle: m.cropHandle,
                      sDragHandle: m.cropHandle,
                      swDragHandle: m.cropHandle,
                      wDragHandle: m.cropHandle,
                    }}
                  >
                    <img
                      src={url}
                      alt={m.original}
                      className="block h-auto max-h-80 w-auto max-w-full touch-none"
                    />
                  </ImageCrop>
                )}
              </div>
            </section>
            <fieldset
              disabled={busy}
              className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4"
            >
              <div className="grid grid-cols-2 gap-3" dir="ltr">
                {keys.map((key) => (
                  <div key={key} className="grid min-w-0 content-end gap-2">
                    <Label dir="auto" htmlFor={id + key}>
                      {m[key]}
                    </Label>
                    <Input
                      id={id + key}
                      value={fields[key]}
                      inputMode="numeric"
                      aria-describedby={id}
                      aria-invalid={size === key}
                      className="h-11 md:text-base"
                      onChange={(e) =>
                        change({ ...fields, [key]: e.target.value })
                      }
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  disabled={source.info.width === source.info.height}
                  onClick={() => change(centered(source.info, true))}
                >
                  {m.square}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => change(centered(source.info))}
                >
                  {m.reset}
                </Button>
              </div>
              <p
                id={id}
                aria-live="polite"
                className={
                  typeof size === "string"
                    ? "text-sm text-destructive"
                    : "text-sm text-muted-foreground"
                }
              >
                {typeof size === "string" ? m.bounds : same ? m.same : m.hint}
              </p>
              <Button
                disabled={same || typeof size !== "object"}
                onClick={() => {
                  if (typeof size === "object") run({ file: source.file, size })
                }}
              >
                {m.crop}
              </Button>
            </fieldset>
            {result && typeof size === "object" && (
              <div ref={preview} className="min-w-0 scroll-mb-4 lg:col-span-2">
                <Preview
                  messages={m}
                  language={lang}
                  width={size.width}
                  height={size.height}
                  result={result}
                  downloadName={
                    source.file.name.replace(/\.gif$/i, "") + "-cropped.gif"
                  }
                />
              </div>
            )}
          </div>
        )
      )}
    </div>
  )
}
