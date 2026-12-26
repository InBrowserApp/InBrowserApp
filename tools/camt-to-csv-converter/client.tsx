import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Landmark } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCamt, csv, type Problem } from "./core/camt"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english
type Source = Exclude<Awaited<ReturnType<typeof readCamt>>, string>
const limit = 12
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const revision = useRef(0)
  const [state, setState] = useState<Source | Problem | "reading">()
  const source = typeof state === "object" ? state : undefined
  const number = new Intl.NumberFormat(lang).format
  async function open(file: File) {
    const request = ++revision.current
    setState("reading")
    const next = await readCamt(file).catch(() => "invalid" as const)
    if (request === revision.current) setState(next)
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <fieldset disabled={!ready} className="min-w-0">
        <FileDropPicker
          name={source?.name ?? ""}
          accept=".xml,.camt,.053"
          formats="CAMT.053 XML"
          icon={Landmark}
          labels={m}
          onFile={open}
          example={{
            label: m.example,
            onClick: () => void open(new File([example], "sample.xml")),
          }}
        />
      </fieldset>
      {typeof state === "string" && (
        <p
          role="status"
          className={
            state === "reading"
              ? "text-sm text-muted-foreground"
              : "text-sm text-destructive"
          }
        >
          {m[state]}
        </p>
      )}
      {source && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-medium" role="status">
              {m.transactions}{" "}
              <span className="ms-1 text-muted-foreground tabular-nums">
                {number(source.rows.length)}
              </span>
            </h2>
            <div className="flex flex-wrap gap-2">
              <Button
                className="h-auto min-h-10 whitespace-normal"
                onClick={() =>
                  downloadBlob(
                    csv(source.rows, m),
                    (source.name.replace(/\.(xml|camt|053)$/i, "") ||
                      "transactions") + ".csv"
                  )
                }
              >
                <Download />
                {m.download}
              </Button>
              <Button
                variant="outline"
                className="h-auto min-h-10 whitespace-normal"
                onClick={() => setState(undefined)}
              >
                {m.clear}
              </Button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <div className="min-w-0 overflow-hidden rounded-lg border">
            <table className="w-full table-fixed text-start text-sm max-sm:block">
              <thead className="bg-muted/50 max-sm:sr-only">
                <tr>
                  <th scope="col" className="w-36 p-2 text-start font-medium">
                    {m.date}
                  </th>
                  <th scope="col" className="p-2 text-start font-medium">
                    {m.party}
                  </th>
                  <th scope="col" className="w-56 p-2 text-end font-medium">
                    {m.amount}
                  </th>
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {source.rows.slice(0, limit).map((row, i) => (
                  <tr
                    key={i}
                    className="border-t align-top max-sm:flex max-sm:flex-wrap max-sm:justify-between max-sm:gap-1 max-sm:p-3 max-sm:first:border-0"
                  >
                    <td className="max-sm:text-muted-foreground sm:p-2">
                      <bdi dir="ltr">{row.date || "—"}</bdi>
                    </td>
                    <td className="max-sm:order-last max-sm:w-full sm:p-2">
                      <bdi>{row.party || row.memo || "—"}</bdi>
                      {row.party && row.memo && (
                        <div className="line-clamp-2 text-xs text-muted-foreground">
                          <bdi>{row.memo}</bdi>
                        </div>
                      )}
                      <div className="text-xs text-muted-foreground">
                        <bdi>
                          {[row.account, row.status]
                            .filter(Boolean)
                            .join(" · ")}
                        </bdi>
                      </div>
                    </td>
                    <td className="text-end tabular-nums max-sm:ms-auto max-sm:font-semibold sm:p-2">
                      <bdi dir="ltr">
                        {row.amount} {row.currency}
                      </bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {source.rows.length > limit && (
            <p className="text-xs text-muted-foreground">
              {m.preview.replace("{count}", number(limit))}
            </p>
          )}
        </section>
      )}
    </div>
  )
}
