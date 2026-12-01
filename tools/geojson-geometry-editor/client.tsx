import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { FilePenLine, Map } from "@workspace/ui/icons"
import { Editor } from "./editor"
import { example } from "./example"
import { readCollection, type Collection } from "./geometry"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

const blank: Collection = { type: "FeatureCollection", features: [] }

export default function Client({
  messages,
  lang,
}: Readonly<{ messages: Messages; lang: string }>) {
  const request = useRef(0)
  const [source, setSource] = useState<{
    name: string
    collection: Collection
    revision: number
  }>()
  const [invalid, setInvalid] = useState(false)

  function openCollection(
    collection: Collection,
    name: string,
    revision = ++request.current
  ) {
    setSource({ name, collection, revision })
    setInvalid(false)
  }

  async function open(file: File) {
    const revision = ++request.current
    try {
      const text = await file.text()
      if (revision !== request.current) return
      openCollection(readCollection(text), file.name, revision)
    } catch {
      if (revision === request.current) setInvalid(true)
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".geojson,.json,application/geo+json"
        formats=".geojson, .json"
        icon={FilePenLine}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => openCollection(example, "harbor-park.geojson"),
        }}
        onFile={(file) => void open(file)}
      />
      {invalid && (
        <p role="status" className="text-sm text-destructive">
          {messages.invalid}
        </p>
      )}
      {source ? (
        <Editor
          key={source.revision}
          initial={source.collection}
          filename={source.name}
          messages={messages}
          lang={lang}
        />
      ) : (
        <Button
          variant="outline"
          className="min-h-11 justify-self-center"
          onClick={() => openCollection(blank, "untitled.geojson")}
        >
          <Map aria-hidden="true" />
          {messages.newMap}
        </Button>
      )}
    </div>
  )
}
