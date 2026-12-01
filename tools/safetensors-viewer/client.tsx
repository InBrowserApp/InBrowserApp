import { useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Layers } from "@workspace/ui/icons"
import { HeaderView } from "./header-view"
import type Messages from "./messages/en.json"
import { createSampleFile } from "./sample"

export default function SafetensorsViewer({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [selection, setSelection] = useState<{ file: File; id: number } | null>(
    null
  )

  function select(file: File | null) {
    setSelection((last) => (file ? { file, id: (last?.id ?? 0) + 1 } : null))
  }

  return (
    <DocumentWorkspace
      tool="safetensors-viewer"
      file={selection?.file ?? null}
      onFile={select}
      accept=".safetensors"
      active={Boolean(selection)}
      fitContent
      lang={lang}
      messages={m}
    >
      {selection ? (
        <HeaderView
          key={selection.id}
          file={selection.file}
          messages={m}
          lang={lang}
        />
      ) : (
        <Empty className="min-h-64">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Layers aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.hint}</EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" onClick={() => select(createSampleFile())}>
            {m.sample}
          </Button>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </Empty>
      )}
    </DocumentWorkspace>
  )
}
