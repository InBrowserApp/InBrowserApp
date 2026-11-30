import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { ArrowLeftRight, Download, Film, ImageIcon } from "@workspace/ui/icons"

import { APNG_ZIP_NAME } from "../core/apng-conversion"
import { useObjectUrl } from "./object-url"
import { ResultPreviewCard } from "./result-preview-card"
import { formatBytes, formatInteger } from "./utils"

import type { GifToApngBatchResult, GifToApngMessages } from "./types"

type ResultsCardProps = Readonly<{
  batchResult: GifToApngBatchResult | null
  isConverting: boolean
  locale: string
  messages: GifToApngMessages
}>

const relatedConversions = [
  { slug: "apng-to-gif-converter", label: "APNG → GIF", Icon: ArrowLeftRight },
  { slug: "apng-to-animated-webp-converter", label: "APNG → WebP", Icon: Film },
] as const

function ResultsCard({
  batchResult,
  isConverting,
  locale,
  messages,
}: ResultsCardProps) {
  const zipUrl = useObjectUrl(batchResult?.zipBlob ?? null)
  const toolsPath = locale === "en" ? "/tools" : `/${locale}/tools`
  const results = batchResult?.results ?? []
  const totalOutputBytes = results.reduce(
    (total, result) => total + result.blob.size,
    0
  )

  return (
    <ToolPanelCard>
      <CardHeader className="border-b p-4">
        <CardTitle>{messages.resultTitle}</CardTitle>
        <CardDescription>{messages.resultDescription}</CardDescription>
      </CardHeader>
      <ToolPanelCardContent aria-live="polite" className="gap-5">
        {results.length ? (
          <>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                {messages.outputLabel}: {formatInteger(results.length, locale)}
              </Badge>
              <Badge variant="outline">
                {messages.totalOutputLabel}:{" "}
                {formatBytes(totalOutputBytes, locale)}
              </Badge>
            </div>

            <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
              {results.map((result) => (
                <ResultPreviewCard
                  key={result.outputName}
                  locale={locale}
                  messages={messages}
                  result={result}
                />
              ))}
            </div>
          </>
        ) : (
          <Empty className="min-h-64 flex-1 border border-dashed border-border/80 bg-muted/20">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ImageIcon aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>
                {isConverting
                  ? messages.convertingLabel
                  : messages.emptyResultTitle}
              </EmptyTitle>
              <EmptyDescription>
                {messages.emptyResultDescription}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </ToolPanelCardContent>
      <ToolPanelCardFooter className="flex-col items-stretch gap-2 px-4 py-2">
        {zipUrl ? (
          <Button asChild className="self-end">
            <a download={APNG_ZIP_NAME} href={zipUrl}>
              <Download aria-hidden="true" data-icon="inline-start" />
              {messages.downloadZipLabel}
            </a>
          </Button>
        ) : null}
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {relatedConversions.map(({ slug, label, Icon }) => (
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-sm underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              href={`${toolsPath}/${slug}/`}
              key={slug}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <bdi dir="ltr">{label}</bdi>
            </a>
          ))}
        </div>
      </ToolPanelCardFooter>
    </ToolPanelCard>
  )
}

export { ResultsCard }
