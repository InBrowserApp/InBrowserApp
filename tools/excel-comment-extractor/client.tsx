import { WorkbookExtractor } from "@workspace/ui/components/tool/workbook-extractor"
import { MessagesSquare } from "@workspace/ui/icons"
import type { Feedback, Messages } from "./types"
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  return (
    <WorkbookExtractor<Feedback>
      lang={lang}
      messages={m}
      worker={() =>
        new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
      }
      icon={MessagesSquare}
      suffix="-comments.csv"
      headers={[m.type, m.author, m.text]}
      fields={(r) => [m[r.kind], r.author, r.text]}
      text={(r) => r.text}
    >
      {(r) => (
        <>
          <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
            <span>{m[r.kind]}</span>
            {r.author && <bdi>{r.author}</bdi>}
          </div>
          <bdi className="whitespace-pre-wrap">{r.text}</bdi>
        </>
      )}
    </WorkbookExtractor>
  )
}
