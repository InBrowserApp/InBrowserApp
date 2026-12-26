import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Mails } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { collect, csvFile, type Messages, type Batch } from "./core/export"
export type { Messages } from "./core/export"
function example() {
  return ["quote.eml", "reply.eml"].map(
    (name, i) =>
      new File(
        [
          [
            "From: " + (i ? "alex" : "sam") + "@example.org",
            "To: " + (i ? "sam" : "alex") + "@example.org",
            "Subject: " + (i ? "Re: " : "") + "Q-2026-03",
            "Date: Mon, 02 Mar 2026 " + (i ? "11" : "09") + ":00:00 +0000",
            "",
            "",
          ].join("\r\n"),
        ],
        name
      )
  )
}
export default function EmailToCsv({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const job = useRef<AbortController | null>(null)
  const [total, setTotal] = useState(0)
  const [current, setCurrent] = useState(0)
  const [batch, setBatch] = useState<Batch>()
  useEffect(() => () => job.current?.abort(), [])
  function clear() {
    job.current?.abort()
    setBatch(undefined)
    setTotal(0)
  }
  async function choose(files: File[]) {
    clear()
    const controller = new AbortController()
    job.current = controller
    setTotal(files.length)
    try {
      const result = await collect(files, controller.signal, m, setCurrent)
      if (!controller.signal.aborted) setBatch(result)
    } catch (error) {
      if (!controller.signal.aborted) throw error
    }
  }
  const hasRows = batch && batch.rows.length > 0
  const count = (label: string, n: number) =>
    label.replace("{count}", n.toLocaleString(lang))
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        name={total ? count(m.selected, total) : ""}
        accept=".eml,.emlx,.msg"
        formats="EML · EMLX · MSG"
        labels={m}
        icon={Mails}
        onFiles={choose}
        example={{ label: m.example, onClick: () => choose(example()) }}
      />
      {total > 0 && (
        <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <p role="status" className="me-auto font-medium">
              {batch ? (
                count(m.converted, batch.rows.length)
              ) : (
                <>
                  {m.working}{" "}
                  <bdi dir="ltr">
                    {current} / {total}
                  </bdi>
                </>
              )}
            </p>
            {hasRows && (
              <Button
                className="h-auto min-h-10 whitespace-normal"
                onClick={() =>
                  downloadBlob(csvFile(batch.rows, m), "emails.csv")
                }
              >
                <Download />
                {m.download}
              </Button>
            )}
            <Button
              variant="outline"
              className="h-auto min-h-10 whitespace-normal"
              onClick={clear}
            >
              {batch ? m.clear : m.cancel}
            </Button>
          </div>
          {batch && batch.skipped.length > 0 && (
            <div className="grid gap-2 rounded-lg border border-destructive/30 p-3 text-sm">
              <p role="alert" className="font-medium text-destructive">
                {count(m.skipped, batch.skipped.length)}
              </p>
              <p className="max-h-32 overflow-auto whitespace-pre-wrap">
                {batch.skipped
                  .map(
                    ({ name, reason }) =>
                      "\u2068" + name + "\u2069 — " + m[reason]
                  )
                  .join("\n")}
              </p>
            </div>
          )}
          {hasRows && (
            <>
              {batch.rows.length > 10 && (
                <p className="text-sm text-muted-foreground">{m.preview}</p>
              )}
              <ul className="divide-y rounded-lg border text-sm">
                {batch.rows.slice(0, 10).map((row, i) => (
                  <li
                    key={i}
                    className="grid min-w-0 gap-x-4 gap-y-1 p-3 sm:grid-cols-2"
                  >
                    <div className="grid min-w-0 content-start gap-1">
                      <bdi className="font-medium">
                        {row.subject || row.filename}
                      </bdi>
                      {row.subject && (
                        <bdi className="text-muted-foreground">
                          {row.filename}
                        </bdi>
                      )}
                      {row.date && (
                        <bdi className="text-muted-foreground">{row.date}</bdi>
                      )}
                    </div>
                    <div className="grid min-w-0 content-start gap-1">
                      {(["from", "to", "cc"] as const).map(
                        (k) =>
                          row[k] && (
                            <p key={k}>
                              <span className="text-muted-foreground">
                                {m[k]}{" "}
                              </span>
                              <bdi>{row[k]}</bdi>
                            </p>
                          )
                      )}
                      {row.count !== 0 && (
                        <p>
                          <span className="text-muted-foreground">
                            {m.count} ({row.count}){" "}
                          </span>
                          <bdi>{row.names}</bdi>
                        </p>
                      )}
                    </div>
                    {row.note && (
                      <p className="text-muted-foreground sm:col-span-2">
                        {row.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </div>
  )
}
