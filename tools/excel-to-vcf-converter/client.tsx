import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { ContactRound, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { writeVcards } from "@workspace/vcard"
import { convert, fields, suggest, type Sheet } from "./core/contacts"
import type { Messages } from "./types"

type Props = { lang: string; messages: Messages }
type Reply = Sheet[] | "failed" | "limit"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm font-normal focus-visible:ring-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function Client({ lang, messages: m }: Props) {
  const [name, setName] = useState("")
  const [reply, setReply] = useState<Reply>()
  const [sheet, setSheet] = useState(0)
  const task = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function reset(filename: string) {
    task.cancel()
    setName(filename)
    setSheet(0)
    setReply(undefined)
  }
  function example() {
    reset("contacts.xlsx")
    setReply([
      {
        name: m.count,
        columns: ["A", "B", "C", "D"],
        missing: false,
        rows: [
          { A: m.fullName, B: m.phone, C: m.email, D: m.company },
          {
            A: "Alex Rivera",
            B: "+1 202 555 0142",
            C: "alex@example.com",
            D: "River Studio",
          },
          {
            A: "Maya Patel",
            B: "+44 7700 900123",
            C: "maya@example.com",
            D: "Maple Press",
          },
          { A: "Nora Chen", B: "0123456789", C: "nora@example.com" },
        ],
      },
    ])
  }
  return (
    <div
      className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!name || undefined}
    >
      <FileDropPicker
        name={name}
        compactName
        accept=".xlsx,.xls"
        formats="XLSX · XLS"
        labels={m}
        icon={ContactRound}
        example={{ label: m.example, onClick: example }}
        onFile={(file) => {
          reset(file.name)
          task.run(file, setReply, () => setReply("failed"))
        }}
      />
      {name && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!reply ? (
              <p role="status">{m.busy}</p>
            ) : typeof reply === "string" ? (
              <p className="text-sm text-destructive" role="alert">
                {m[reply]}
              </p>
            ) : !reply.length ? (
              <p role="status">{m.empty}</p>
            ) : (
              <label className="grid max-w-sm min-w-0 flex-1 gap-1 text-sm font-medium">
                {m.sheet}
                <select
                  className={select}
                  value={sheet}
                  onChange={(e) => setSheet(+e.target.value)}
                >
                  {reply.map((s, i) => (
                    <option key={i} value={i}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <Button
              className={action}
              variant="ghost"
              onClick={() => reset("")}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          {Array.isArray(reply) && reply[sheet] && (
            <MappingPanel
              key={sheet}
              sheet={reply[sheet]}
              lang={lang}
              messages={m}
              filename={name}
            />
          )}
        </>
      )}
    </div>
  )
}

function MappingPanel({
  sheet,
  lang,
  messages: m,
  filename,
}: Props & { sheet: Sheet; filename: string }) {
  const [mapping, setMapping] = useState(() => suggest(sheet, m))
  const [header, setHeader] = useState(Object.keys(mapping).length > 0)
  const { contacts, skipped, scientific } = convert(sheet.rows, mapping, header)
  function download() {
    const blob = new Blob([writeVcards(contacts)], {
      type: "text/vcard;charset=utf-8",
    })
    downloadBlob(
      blob,
      fitDownloadName(filename.replace(/\.xlsx?$/i, "") + ".vcf")
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <h2 className="font-semibold">{m.mapping}</h2>
        <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
          <Checkbox
            checked={header}
            onCheckedChange={(v) => setHeader(v === true)}
          />
          {m.header}
        </label>
        <div className="grid grid-cols-2 gap-3 max-[365px]:grid-cols-1">
          {fields.map((k) => (
            <label
              key={k}
              className="grid min-w-0 content-between gap-1 text-sm font-medium max-[365px]:grid-cols-[2fr_3fr] max-[365px]:items-center"
            >
              {m[k]}
              <select
                className={select}
                value={mapping[k] ?? ""}
                onChange={(e) => {
                  const col = e.target.value
                  const next = { ...mapping }
                  for (const field of fields)
                    if (next[field] === col) delete next[field]
                  next[k] = col
                  setMapping(next)
                }}
              >
                <option value="">{m.skip}</option>
                {sheet.columns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                    {sheet.rows[0]![col]
                      ? " · " + sheet.rows[0]![col]!.slice(0, 100)
                      : ""}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
      <section className={panel}>
        <h2 className="font-semibold">{m.preview}</h2>
        <div role="status" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <span>
            {m.count} <strong>{contacts.length.toLocaleString(lang)}</strong>
          </span>
          <span>
            {m.skipped} <strong>{skipped.toLocaleString(lang)}</strong>
          </span>
        </div>
        {sheet.missing && (
          <p role="alert" className="text-sm text-destructive">
            {m.missing}
          </p>
        )}
        {scientific && (
          <p role="alert" className="text-sm text-destructive">
            {m.scientific}
          </p>
        )}
        {!!contacts.length && (
          <>
            <ul className="divide-y">
              {contacts.slice(0, 5).map((c, i) => (
                <li className="grid min-w-0 gap-1 py-2 text-sm" key={i}>
                  <details>
                    <summary className="cursor-pointer font-medium">
                      <bdi className="inline-block max-w-full truncate align-middle">
                        {c.fullName}
                      </bdi>
                      <span className="flex flex-wrap gap-x-3 font-normal text-muted-foreground">
                        {[c.phone, c.email, c.company].map((v, j) =>
                          v && v !== c.fullName ? (
                            <bdi
                              className="line-clamp-2"
                              dir={j < 2 ? "ltr" : "auto"}
                              key={j}
                            >
                              {v}
                            </bdi>
                          ) : null
                        )}
                      </span>
                    </summary>
                    <dl className="mt-2 grid grid-cols-[2fr_3fr] gap-2">
                      {fields.map(
                        (key) =>
                          c[key] && (
                            <div className="contents" key={key}>
                              <dt className="text-muted-foreground">
                                {m[key]}
                              </dt>
                              <dd
                                className="min-w-0 whitespace-pre-wrap"
                                dir={
                                  key === "phone" || key === "email"
                                    ? "ltr"
                                    : "auto"
                                }
                              >
                                {c[key]}
                              </dd>
                            </div>
                          )
                      )}
                    </dl>
                  </details>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">{m.review}</p>
          </>
        )}
        <Button
          className={action}
          disabled={!contacts.length || scientific}
          onClick={download}
        >
          <Download />
          {m.download}
        </Button>
      </section>
    </div>
  )
}
