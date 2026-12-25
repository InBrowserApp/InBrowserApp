import { useId, useState } from "react"
import { useGifTransform } from "@workspace/ui/components/tool/gif-transform"
import { Preview } from "@workspace/ui/components/tool/animation-maker/preview"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { adjust, scaled, target, type Fields } from "./core/size"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function GifResizer({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [fields, setFields] = useState<Fields>({ width: "", height: "" })
  const { source, result, url, preview, busy, clearResult, run, picker } =
    useGifTransform(m, (info) => setFields(scaled(info, 0.5)))
  const size = source && target(source.info, fields)
  function change(next: Fields) {
    setFields(next)
    clearResult()
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
      {picker}
      {source && (
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{m.original}</h2>
              <bdi dir="ltr" className="text-sm text-muted-foreground">
                {source.info.width} × {source.info.height} px
              </bdi>
            </div>
            <div className="grid min-h-36 place-items-center overflow-hidden rounded-lg bg-muted/50">
              {url && (
                <img
                  alt={m.original}
                  src={url}
                  className="max-h-64 max-w-full object-contain"
                />
              )}
            </div>
          </section>
          <fieldset
            disabled={busy}
            className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4"
          >
            <div className="grid grid-cols-2 gap-3" dir="ltr">
              {(["width", "height"] as const).map((key) => (
                <div key={key} className="grid min-w-0 content-end gap-2">
                  <Label dir="auto" htmlFor={id + key}>
                    {m[key]}
                  </Label>
                  <Input
                    id={id + key}
                    value={fields[key]}
                    inputMode="numeric"
                    aria-describedby={id}
                    aria-invalid={size === "size"}
                    className="h-11 md:text-base"
                    onChange={(e) =>
                      change(adjust(source.info, key, e.target.value, lang))
                    }
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1">
              {[25, 50, 75, 150].map((percent) => {
                const preset = scaled(source.info, percent / 100)
                const selected =
                  fields.width === preset.width &&
                  fields.height === preset.height
                return (
                  <Button
                    key={percent}
                    className="px-1"
                    aria-pressed={selected}
                    variant={selected ? "secondary" : "outline"}
                    onClick={() => {
                      if (!selected) change(preset)
                    }}
                  >
                    {(percent / 100).toLocaleString(lang, { style: "percent" })}
                  </Button>
                )
              })}
            </div>
            <p
              id={id}
              className={
                typeof size === "string"
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {typeof size === "string" ? m[size] : m.hint}
            </p>
            <Button
              disabled={typeof size !== "object"}
              onClick={() => {
                if (typeof size === "object") run({ file: source.file, size })
              }}
            >
              {m.resize}
            </Button>
          </fieldset>
          {result && typeof size === "object" && (
            <div ref={preview} className="min-w-0 scroll-mb-4 md:col-span-2">
              <Preview
                messages={m}
                language={lang}
                width={size.width}
                height={size.height}
                result={result}
                downloadName={
                  source.file.name.replace(/\.gif$/i, "") + "-resized.gif"
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
