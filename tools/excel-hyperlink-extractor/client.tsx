import { WorkbookExtractor } from "@workspace/ui/components/tool/workbook-extractor"
import { Link2 } from "@workspace/ui/icons"
import type { Link, Messages } from "./types"
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  return (
    <WorkbookExtractor<Link>
      lang={lang}
      messages={m}
      worker={() =>
        new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
      }
      icon={Link2}
      suffix="-links.csv"
      headers={[m.target, m.label]}
      fields={(r) => [r.target, r.label]}
      text={(r) => r.target}
    >
      {(r) => (
        <>
          <code dir="ltr" className="whitespace-pre-wrap">
            {r.target}
          </code>
          {r.label && r.label !== r.target && (
            <bdi className="whitespace-pre-wrap text-muted-foreground">
              {r.label}
            </bdi>
          )}
        </>
      )}
    </WorkbookExtractor>
  )
}
