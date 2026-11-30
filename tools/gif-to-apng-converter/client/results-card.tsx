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
import { Download, Film, ImageIcon, Undo2 } from "@workspace/ui/icons"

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
      {zipUrl && results.length > 1 ? (
        <ToolPanelCardFooter className="justify-end border-t p-4">
          <Button asChild>
            <a download={APNG_ZIP_NAME} href={zipUrl}>
              <Download aria-hidden="true" data-icon="inline-start" />
              {messages.downloadZipLabel}
            </a>
          </Button>
        </ToolPanelCardFooter>
      ) : null}
      <ToolPanelCardFooter className="flex-wrap gap-x-5 gap-y-1 px-4 py-2">
        <a
          className="inline-flex min-h-10 items-center gap-2 rounded-sm underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          href={`${toolsPath}/apng-to-gif-converter/`}
        >
          <Undo2
            aria-hidden="true"
            className="size-4 shrink-0 rtl:-scale-x-100"
          />
          <bdi dir="ltr">APNG → GIF</bdi>
        </a>
        <a
          className="inline-flex min-h-10 items-center gap-2 rounded-sm underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          href={`${toolsPath}/gif-to-animated-webp-converter/`}
        >
          <Film aria-hidden="true" className="size-4 shrink-0" />
          <bdi dir="ltr">GIF → WebP</bdi>
        </a>
      </ToolPanelCardFooter>
    </ToolPanelCard>
  )
}

export { ResultsCard }
