import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { MoveUpRight, Check, TriangleAlert } from "@workspace/ui/icons"
import { formatDecimalFileSize } from "@workspace/ui/lib/format-file-size"
import { cn } from "@workspace/ui/lib/utils"
import { checkSticker, type StickerInfo } from "./core/sticker"
import type { Messages } from "./messages"

export function StickerCheck({
  info,
  bytes,
  name,
  lang,
  guide,
  compressorPath,
  messages: m,
}: {
  info: StickerInfo
  bytes: number
  name: string
  lang: string
  guide: string
  compressorPath: string
  messages: Messages
}) {
  const { total, ...checks } = checkSticker(info, bytes, name)
  const integer = new Intl.NumberFormat(lang)
  const seconds = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "second",
    maximumFractionDigits: 6,
  })
  const colors: Partial<Record<number, string>> = {
    2: "RGB",
    3: m.indexed,
    6: "RGBA",
  }
  const current = {
    fileSize: formatDecimalFileSize(
      bytes,
      lang,
      Math.abs(bytes - 1_000_000) < 5_000 ? 6 : 2
    ),
    dimensions: `${integer.format(info.width)} × ${integer.format(info.height)} px`,
    frames: integer.format(info.count),
    loopDuration: seconds.format(info.seconds),
    plays: info.plays ? integer.format(info.plays) : m.infinite,
    totalDuration: Number.isFinite(total) ? seconds.format(total) : m.infinite,
    color: colors[info.colorType] ?? m.grayscale,
    transparency: info.transparent ? m.yes : m.no,
    motion: info.moves ? m.yes : m.no,
    extension: checks.extension ? ".png" : m.extensionMissing,
  }
  const passed = Object.values(checks).every(Boolean)

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div>
          <h2 className="font-semibold">{m.lineTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground" role="status">
            {passed ? m.checksPassed : m.checksFailed}
          </p>
        </div>
        <dl className="divide-y border-y">
          {Object.entries(checks).map(([id, pass]) => {
            const key = id as keyof typeof checks
            const Icon = pass ? Check : TriangleAlert
            return (
              <div
                key={key}
                className="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,auto)] items-start gap-x-2.5 py-2.5 text-sm"
              >
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 size-4",
                    pass
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-destructive"
                  )}
                />
                <dt className="min-w-0 wrap-anywhere">
                  <span className="font-medium">{m[key]}</span>
                  {!pass && (
                    <span className="block text-xs text-muted-foreground">
                      {m[`${key}Rule`]}
                    </span>
                  )}
                  {key === "fileSize" && !pass && (
                    <a
                      href={compressorPath}
                      className="mt-1 inline-block font-medium text-primary underline underline-offset-4"
                    >
                      {m.compressorLink}
                    </a>
                  )}
                </dt>
                <dd className="text-end wrap-anywhere text-muted-foreground tabular-nums">
                  <span className="sr-only">
                    {pass ? m.checkPassed : m.checkFailed}{" "}
                  </span>
                  <bdi>{current[key]}</bdi>
                </dd>
              </div>
            )
          })}
        </dl>
        <a
          href={guide}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-8 w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {m.lineGuide}
          <MoveUpRight className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
