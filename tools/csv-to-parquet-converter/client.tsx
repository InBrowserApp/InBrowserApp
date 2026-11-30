import { useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Folder, Lock, Table2 } from "@workspace/ui/icons"
import { Conversion } from "./conversion-panel"
import type { Messages } from "./types"

const sample = `order_id,customer,quantity,total,paid,order_date
00123,Ana García,2,24.50,true,2026-01-15
00124,Ken Ito,1,18.00,false,2026-01-16
00125,Maya Ali,3,12.75,true,2026-01-17
00126,Sam Lee,1,,false,2026-01-18`

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<{ file: File; id: number } | null>(
    null
  )
  function select(file: File | null) {
    setSelection((current) =>
      file ? { file, id: (current?.id ?? 0) + 1 } : null
    )
  }

  return (
    <DocumentWorkspace
      tool="csv-to-parquet-converter"
      file={selection?.file ?? null}
      onFile={select}
      accept=".csv,.tsv,text/csv,text/tab-separated-values"
      active={Boolean(selection)}
      fitContent
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-64 gap-4">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Table2 aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex flex-wrap justify-center gap-2">
              <Button size="lg" data-file-open onClick={chooseFile}>
                <Folder data-icon="inline-start" aria-hidden="true" />
                {m.open}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => select(new File([sample], "sample-orders.csv"))}
              >
                {m.sample}
              </Button>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock aria-hidden="true" className="size-3 shrink-0" />
              {m.privacy}
            </p>
          </EmptyContent>
        </Empty>
      )}
    >
      {selection ? (
        <Conversion
          key={selection.id}
          file={selection.file}
          messages={m}
          lang={lang}
        />
      ) : null}
    </DocumentWorkspace>
  )
}
