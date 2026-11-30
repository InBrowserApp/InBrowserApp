import { useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { FileText, FolderInput } from "@workspace/ui/icons"
import {
  checkLinks,
  type LinkReport,
  type ProjectFile,
} from "./core/check-links"
import { sampleProject } from "./sample"
import type { Messages } from "./types"

type Scan = Readonly<{
  folder: string
  report?: LinkReport
}>

function reportMessage(report: LinkReport, messages: Messages) {
  if (report.documents === 0) return messages.noDocuments
  if (report.links === 0) return messages.noLinks
  return messages.allValid
}

function ScanResults({
  report,
  messages,
  language,
}: Readonly<{ report: LinkReport; messages: Messages; language: string }>) {
  const format = new Intl.NumberFormat(language)
  const stats = [
    [messages.documents, report.documents],
    [messages.links, report.links],
    [messages.issues, report.issues.length],
  ] as const
  const columns = [messages.origin, messages.target, messages.reason]
  const reportText = [
    columns.join("\t"),
    ...report.issues.map(({ source, target, reason }) =>
      [source, target, messages[reason]].join("\t")
    ),
  ].join("\n")

  return (
    <Card>
      <CardHeader className="items-center">
        <CardTitle>{messages.results}</CardTitle>
        {report.issues.length > 0 && (
          <CardAction>
            <ToolCopyButton
              value={reportText}
              variant="default"
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
            />
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="grid gap-4">
        <dl className="grid grid-cols-3 gap-3 rounded-lg border bg-muted/30 p-3">
          {stats.map(([label, value]) => (
            <div key={label} className="flex min-w-0 flex-col gap-1">
              <dt className="text-xs wrap-break-word text-muted-foreground">
                {label}
              </dt>
              <dd className="mt-auto text-lg font-semibold tabular-nums">
                {format.format(value)}
              </dd>
            </div>
          ))}
        </dl>
        {report.issues.length === 0 ? (
          <p role="status" className="text-muted-foreground">
            {reportMessage(report, messages)}
          </p>
        ) : (
          <Table className="table-fixed max-sm:block">
            <TableHeader className="max-sm:sr-only">
              <TableRow>
                {columns.map((column) => (
                  <TableHead
                    key={column}
                    className="h-auto py-2 text-start whitespace-normal"
                  >
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="max-sm:block">
              {report.issues.map(({ source, target, reason }, index) => (
                <TableRow
                  key={index}
                  className="max-sm:grid max-sm:gap-2 max-sm:py-3"
                >
                  <TableCell className="whitespace-normal max-sm:grid max-sm:grid-cols-[5rem_minmax(0,1fr)] max-sm:gap-2 max-sm:p-0">
                    <span className="text-xs text-muted-foreground sm:hidden">
                      {messages.origin}
                    </span>
                    <bdi dir="ltr" className="font-mono break-all">
                      {source}
                    </bdi>
                  </TableCell>
                  <TableCell className="whitespace-normal max-sm:grid max-sm:grid-cols-[5rem_minmax(0,1fr)] max-sm:gap-2 max-sm:p-0">
                    <span className="text-xs text-muted-foreground sm:hidden">
                      {messages.target}
                    </span>
                    <bdi dir="ltr" className="font-mono break-all">
                      {target || "—"}
                    </bdi>
                  </TableCell>
                  <TableCell className="wrap-break-word whitespace-normal max-sm:grid max-sm:grid-cols-[5rem_minmax(0,1fr)] max-sm:gap-2 max-sm:p-0">
                    <span className="text-xs text-muted-foreground sm:hidden">
                      {messages.reason}
                    </span>
                    {messages[reason]}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}

export default function MarkdownLocalLinkChecker({
  messages,
  language,
}: Readonly<{ messages: Messages; language: string }>) {
  const picker = useRef<HTMLInputElement>(null)
  const active = useRef<AbortController>(null)
  const [scan, setScan] = useState<Scan>()

  async function run(folder: string, files: readonly ProjectFile[]) {
    active.current?.abort()
    const request = new AbortController()
    active.current = request
    setScan({ folder })

    const report = await checkLinks(files, request.signal)
    if (report && !request.signal.aborted) setScan({ folder, report })
  }

  function scanFolder(files: File[]) {
    const first = files[0]
    if (!first) return

    const folder = first.webkitRelativePath.split("/")[0] || first.name
    void run(
      folder,
      files.map((file) => ({
        path:
          file.webkitRelativePath.slice(
            file.webkitRelativePath.indexOf("/") + 1
          ) || file.name,
        read: () => file.text(),
      }))
    )
  }

  return (
    <div className="grid min-w-0 gap-4">
      <Card>
        <CardHeader className="items-center">
          <CardTitle>{messages.project}</CardTitle>
          <CardAction>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => picker.current?.click()}
            >
              <FolderInput data-icon="inline-start" aria-hidden="true" />
              {messages.chooseFolder}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => void run(messages.exampleFolder, sampleProject)}
            >
              <FileText data-icon="inline-start" aria-hidden="true" />
              {messages.example}
            </Button>
            <input
              ref={picker}
              aria-label={messages.chooseFolder}
              type="file"
              multiple
              hidden
              {...{ webkitdirectory: "" }}
              onChange={(event) => {
                const files = Array.from(event.currentTarget.files ?? [])
                event.currentTarget.value = ""
                scanFolder(files)
              }}
            />
          </CardAction>
        </CardHeader>
        <CardContent>
          {!scan ? (
            <p className="text-muted-foreground">{messages.folderHelp}</p>
          ) : scan.report ? (
            <p className="font-mono break-all">
              <bdi>{scan.folder}</bdi>
            </p>
          ) : (
            <p role="status" className="wrap-break-word text-muted-foreground">
              {messages.scanning.replace("{folder}", () => scan.folder)}
            </p>
          )}
        </CardContent>
      </Card>

      {scan?.report && (
        <ScanResults
          report={scan.report}
          messages={messages}
          language={language}
        />
      )}
    </div>
  )
}
