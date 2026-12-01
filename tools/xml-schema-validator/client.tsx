import { useEffect, useRef, useState } from "react"

import { useTextFileImport } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Eraser,
  FileCheck,
  FolderInput,
  LoaderCircle,
  Sparkles,
  X,
} from "@workspace/ui/icons"

import type Messages from "./messages/en.json"
import { Results, type ValidationState } from "./results"
import { SourceCard, type Source } from "./source-card"

const example = {
  xml: `<?xml version="1.0" encoding="UTF-8"?>
<invoice xmlns="urn:invoices">
  <number>INV-1042</number>
  <total>49.50</total>
</invoice>`,
  xsd: `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
  targetNamespace="urn:invoices" elementFormDefault="qualified">
  <xs:element name="invoice">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="number" type="xs:string"/>
        <xs:element name="total" type="xs:decimal"/>
      </xs:sequence>
    </xs:complexType>
  </xs:element>
</xs:schema>`,
}

type SourceKind = "xml" | "xsd"

const emptySource: Source = { text: "", filename: "", readError: false }

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

function XmlSchemaValidator({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const job = useRef<Worker | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const importers = {
    xml: useTextFileImport(decode),
    xsd: useTextFileImport(decode),
  }
  const [sources, setSources] = useState({ xml: emptySource, xsd: emptySource })
  const [dependencies, setDependencies] = useState<File[]>([])
  const [validation, setValidation] = useState<ValidationState | null>(null)

  useEffect(() => () => job.current?.terminate(), [])

  function resetValidation() {
    job.current?.terminate()
    job.current = null
    setValidation(null)
  }

  function updateSource(kind: SourceKind, text: string, filename: string) {
    importers[kind].cancel()
    resetValidation()
    setSources((previous) => ({
      ...previous,
      [kind]: { text, filename, readError: false },
    }))
  }

  function replaceSources(texts: typeof example | null) {
    importers.xml.cancel()
    importers.xsd.cancel()
    resetValidation()
    setSources({
      xml: { ...emptySource, text: texts?.xml ?? "" },
      xsd: { ...emptySource, text: texts?.xsd ?? "" },
    })
    setDependencies([])
  }

  function open(kind: SourceKind, file: File) {
    void importers[kind].read(
      file,
      (text) => updateSource(kind, text, file.name),
      () => {
        setSources((previous) => ({
          ...previous,
          [kind]: { ...previous[kind], readError: true },
        }))
      }
    )
  }

  function validate() {
    if (job.current) return
    const worker = new Worker(
      new URL("./validate.worker.ts", import.meta.url),
      { type: "module" }
    )
    job.current = worker
    setValidation({ kind: "validating" })

    function complete(result: ValidationState) {
      if (job.current !== worker) return
      worker.terminate()
      job.current = null
      setValidation(result)
    }

    worker.onmessage = (
      event: MessageEvent<Exclude<ValidationState, { kind: "validating" }>>
    ) => complete(event.data)
    worker.onerror = () => complete({ kind: "failed" })
    worker.postMessage({
      xml: sources.xml.text,
      xsd: sources.xsd.text,
      xmlName: sources.xml.filename || undefined,
      xsdName: sources.xsd.filename || undefined,
      files: dependencies,
    })
  }

  const hasSources = !!(
    sources.xml.text ||
    sources.xml.filename ||
    sources.xsd.text ||
    sources.xsd.filename ||
    dependencies.length
  )
  const SourceActionIcon = hasSources ? Eraser : Sparkles

  return (
    <div className="grid min-w-0 gap-4">
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="justify-self-start"
        onClick={() => replaceSources(hasSources ? null : example)}
      >
        <SourceActionIcon data-icon="inline-start" aria-hidden="true" />
        {hasSources ? m.clear : m.example}
      </Button>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
        {(["xml", "xsd"] as const).map((kind) => (
          <SourceCard
            key={kind}
            kind={kind}
            source={sources[kind]}
            label={m[kind]}
            placeholder={kind === "xml" ? m.pasteXml : m.pasteXsd}
            openLabel={m.open}
            readError={m.readError}
            onText={(text) => updateSource(kind, text, sources[kind].filename)}
            onFile={(file) => open(kind, file)}
          >
            {kind === "xsd" && (
              <details className="min-w-0 rounded-lg border border-border px-3 py-2">
                <summary className="cursor-pointer text-sm">
                  {m.dependencies}
                </summary>
                <div className="mt-3 grid gap-2">
                  <input
                    ref={fileInput}
                    type="file"
                    accept=".xsd,.xml"
                    multiple
                    hidden
                    onChange={(event) => {
                      const next = Array.from(event.currentTarget.files ?? [])
                      event.currentTarget.value = ""
                      if (next.length === 0) return
                      resetValidation()
                      setDependencies((previous) => [
                        ...new Map(
                          [...previous, ...next].map((file) => [
                            file.name,
                            file,
                          ])
                        ).values(),
                      ])
                    }}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="justify-self-start"
                    onClick={() => fileInput.current?.click()}
                  >
                    <FolderInput data-icon="inline-start" aria-hidden="true" />
                    {m.addDependencies}
                  </Button>
                  {dependencies.map((file) => (
                    <div
                      className="flex min-w-0 items-center justify-between gap-2"
                      key={file.name}
                    >
                      <bdi className="min-w-0 text-sm wrap-anywhere">
                        {file.name}
                      </bdi>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        aria-label={m.removeDependency.replace(
                          "{name}",
                          file.name
                        )}
                        onClick={() => {
                          resetValidation()
                          setDependencies((previous) =>
                            previous.filter((entry) => entry.name !== file.name)
                          )
                        }}
                      >
                        <X aria-hidden="true" />
                      </Button>
                    </div>
                  ))}
                </div>
              </details>
            )}
          </SourceCard>
        ))}
      </div>
      <Button
        type="button"
        className="justify-self-start"
        disabled={!sources.xml.text.trim() || !sources.xsd.text.trim()}
        aria-disabled={validation?.kind === "validating"}
        onClick={validate}
      >
        {validation?.kind === "validating" ? (
          <LoaderCircle
            data-icon="inline-start"
            className="motion-safe:animate-spin"
            aria-hidden="true"
          />
        ) : (
          <FileCheck data-icon="inline-start" aria-hidden="true" />
        )}
        {m.validate}
      </Button>
      <Results validation={validation} messages={m} lang={lang} />
    </div>
  )
}

export default XmlSchemaValidator
