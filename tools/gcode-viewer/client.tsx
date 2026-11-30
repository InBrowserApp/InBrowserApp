import { lazy, Suspense, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Route } from "@workspace/ui/icons"
import { createExample } from "./example"

import type Messages from "./messages/en.json"

const Preview = lazy(() => import("./preview"))

type Props = { messages: typeof Messages; lang: string }

export default function Client({ messages, lang }: Props) {
  const [selection, setSelection] = useState<{ file: File; id: number }>()

  function open(file: File) {
    setSelection((previous) => ({ file, id: (previous?.id ?? 0) + 1 }))
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={selection?.file.name ?? ""}
        accept=".gcode,.gco,.bgcode"
        formats="GCODE · GCO · BGCODE"
        icon={Route}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => open(createExample()),
        }}
        onFile={open}
      />
      {selection && (
        <Suspense fallback={<p role="status">{messages.loading}</p>}>
          <Preview
            key={selection.id}
            file={selection.file}
            lang={lang}
            messages={messages}
          />
        </Suspense>
      )}
    </div>
  )
}
