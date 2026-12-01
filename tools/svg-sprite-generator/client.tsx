import { useMemo, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Layers, Trash2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import type { SvgError } from "./core/prepare"
import {
  nextSymbolId,
  previewSvg,
  spriteSvg,
  useSnippet,
  type Icon,
} from "./core/sprite"
import type { Messages } from "./messages"

const samples = [
  [
    "home.svg",
    '<path d="m4 11 8-7 8 7v8a1 1 0 0 1-1 1h-5v-5h-4v5H5a1 1 0 0 1-1-1z" fill="#4f46e5"/>',
  ],
  [
    "compass.svg",
    '<circle cx="12" cy="12" r="9" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/><path d="m8 16 2-6 6-2-2 6z" fill="#0f766e"/>',
  ],
  [
    "flag.svg",
    '<path d="M5 21V5" stroke="#be123c" stroke-width="2" stroke-linecap="round"/><path d="M6 5c4-3 8 3 13 0v9c-5 3-9-3-13 0z" fill="#fb7185"/>',
  ],
] as const

type FileError = { name: string; reason: SvgError | "readError" }

function IconCard({
  icon,
  messages: m,
  onRemove,
}: {
  icon: Icon
  messages: Messages
  onRemove: () => void
}) {
  const blob = useMemo(
    () => new Blob([previewSvg(icon)], { type: "image/svg+xml" }),
    [icon]
  )
  const image = useObjectUrl(blob)
  return (
    <li className="grid min-w-0 gap-3 rounded-lg border bg-background p-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-md border bg-neutral-300 p-1 dark:bg-neutral-500">
          {image ? (
            <img
              src={image}
              alt=""
              className="max-h-full max-w-full object-contain"
            />
          ) : null}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium wrap-anywhere">
            <bdi>{icon.name}</bdi>
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{m.symbolId}</p>
          <code dir="ltr" className="block text-sm wrap-anywhere">
            #{icon.id}
          </code>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToolCopyButton
          value={useSnippet(icon.id)}
          copyLabel={m.copySnippet}
          copiedLabel={m.copiedSnippet}
          failedLabel={m.copyFailed}
          ariaLabel={`${m.copySnippet} #${icon.id}`}
          className="min-h-10 sm:min-h-8"
        />
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          className="size-10 shrink-0 sm:size-8"
          aria-label={m.removeIcon.replace("{name}", icon.name)}
          onClick={onRemove}
        >
          <Trash2 />
        </Button>
      </div>
    </li>
  )
}

export default function SvgSpriteGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [icons, setIcons] = useState<Icon[]>([])
  const [pending, setPending] = useState(0)
  const [feedback, setFeedback] = useState<FileError[] | "loadError">([])
  const queue = useRef(Promise.resolve())
  const usedIds = useRef(new Set<string>())

  function add(files: File[]) {
    setPending((current) => current + 1)
    queue.current = queue.current.then(async () => {
      const added: Icon[] = []
      const failed: FileError[] = []
      try {
        const { prepareIcon } = await import("./core/prepare")
        for (const file of files) {
          let source: string
          try {
            source = await file.text()
          } catch {
            failed.push({ name: file.name, reason: "readError" })
            continue
          }

          const id = nextSymbolId(file.name, usedIds.current)
          const result = prepareIcon(source, file.name, id)
          if ("error" in result) {
            failed.push({ name: file.name, reason: result.error })
          } else {
            usedIds.current.add(id)
            added.push(result.icon)
          }
        }
        setIcons((current) => [...current, ...added])
        setFeedback(failed)
      } catch {
        setFeedback("loadError")
      } finally {
        setPending((current) => current - 1)
      }
    })
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={
          icons.length
            ? m.iconCount.replace(
                "{count}",
                new Intl.NumberFormat(lang).format(icons.length)
              )
            : ""
        }
        accept="image/svg+xml,.svg"
        formats="SVG"
        icon={Layers}
        labels={{
          chooseFile: m.chooseIcons,
          changeFile: m.addIcons,
          dropHint: m.dropIcons,
        }}
        example={{
          label: m.tryExample,
          onClick: () =>
            add(
              samples.map(
                ([name, svg]) =>
                  new File(
                    [
                      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${svg}</svg>`,
                    ],
                    name,
                    { type: "image/svg+xml" }
                  )
              )
            ),
        }}
        onFiles={add}
      />
      {pending > 0 ? (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      ) : null}
      {feedback === "loadError" ? (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      ) : feedback.length ? (
        <ul role="alert" className="grid gap-1 text-sm text-destructive">
          {feedback.map(({ name, reason }, index) => (
            <li key={index} className="wrap-anywhere">
              <bdi className="font-medium">{name}</bdi> · {m[reason]}
            </li>
          ))}
        </ul>
      ) : null}
      {icons.length > 0 ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-medium">{m.symbols}</h2>
              <Button
                type="button"
                className="min-h-11 sm:min-h-9"
                disabled={pending > 0}
                onClick={() =>
                  downloadBlob(
                    new Blob([spriteSvg(icons)], { type: "image/svg+xml" }),
                    "sprite.svg"
                  )
                }
              >
                <Download data-icon="inline-start" />
                {m.downloadSprite}
              </Button>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {icons.map((icon) => (
                <IconCard
                  key={icon.id}
                  icon={icon}
                  messages={m}
                  onRemove={() => {
                    usedIds.current.delete(icon.id)
                    setIcons((current) =>
                      current.filter((item) => item.id !== icon.id)
                    )
                  }}
                />
              ))}
            </ul>
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : null}
    </div>
  )
}
