import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { ProjectionBatchMessages } from "./projection-batch"

export type ProjectionReport = {
  items: (
    | { input: string; name: string; data: BlobPart }
    | {
        input: string
        error: "invalidFile" | "sourceError" | "conversionError"
      }
  )[]
  archive?: Uint8Array<ArrayBuffer>
}

export function ProjectionBatchResults({
  report,
  messages,
  archiveName,
  mime,
}: Readonly<{
  report: ProjectionReport
  messages: ProjectionBatchMessages
  archiveName: string
  mime: string
}>) {
  return (
    <Card>
      <CardHeader className="flex flex-wrap items-center justify-between gap-2">
        <CardTitle>{messages.results}</CardTitle>
        {report.archive && (
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              downloadBlob(
                new Blob([report.archive!], { type: "application/zip" }),
                archiveName
              )
            }
          >
            <Download aria-hidden="true" />
            {messages.zip}
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2">
          {report.items.map((item, index) => (
            <li
              key={index}
              className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm"
            >
              <div className="min-w-0 flex-1 basis-28 wrap-anywhere">
                <p className="font-medium">
                  <bdi>{item.input}</bdi>
                </p>
                <p
                  className={
                    "error" in item
                      ? "text-destructive"
                      : "text-muted-foreground"
                  }
                >
                  {"error" in item ? (
                    messages[item.error]
                  ) : (
                    <bdi>{item.name}</bdi>
                  )}
                </p>
              </div>
              {"data" in item && (
                <Button
                  type="button"
                  size="sm"
                  className="min-h-10 sm:min-h-0"
                  variant="outline"
                  onClick={() =>
                    downloadBlob(
                      new Blob([item.data], { type: mime }),
                      item.name
                    )
                  }
                >
                  <Download aria-hidden="true" />
                  {messages.download}
                </Button>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
