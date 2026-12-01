import { useId, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { Eraser, FileText, Route, Sparkles } from "@workspace/ui/icons"

import { evaluateXPath, type XPathOutcome } from "./core/evaluate"
import { XPathResults } from "./results"
import type Messages from "./messages/en.json"

const exampleXml = `<catalog xmlns="urn:books">
  <book id="b101" available="yes">
    <title>The Greenhouse</title>
  </book>
  <book id="b102" available="no">
    <title>Walking Home</title>
  </book>
  <book id="b103" available="yes">
    <title>Tiny Gardens</title>
  </book>
</catalog>`
const exampleQuery = "//ns:book[@available='yes']/ns:title/text()"

function XPathTester({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const sourceId = useId()
  const expressionId = useId()
  const namespacesId = useId()
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const [{ xml, filename }, setSource] = useState({ xml: "", filename: "" })
  const [expression, setExpression] = useState("")
  const [namespaces, setNamespaces] = useState("")
  const [outcome, setOutcome] = useState<XPathOutcome | null>(null)
  const [readError, setReadError] = useState(false)

  function updateSource(text: string, name = "") {
    importer.cancel()
    setSource({ xml: text, filename: name })
    setOutcome(null)
    setReadError(false)
  }

  const hasInput = !!(xml || filename || expression || namespaces)
  const SourceActionIcon = hasInput ? Eraser : Sparkles

  return (
    <div className="grid min-w-0 gap-4">
      <Button
        type="button"
        size="sm"
        className="justify-self-start"
        variant="outline"
        onClick={() => {
          updateSource(hasInput ? "" : exampleXml)
          setExpression(hasInput ? "" : exampleQuery)
          setNamespaces("")
        }}
      >
        <SourceActionIcon data-icon="inline-start" aria-hidden="true" />
        {hasInput ? m.clear : m.example}
      </Button>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-4 shrink-0" aria-hidden="true" />
              <h2>
                <label htmlFor={sourceId}>{m.xml}</label>
              </h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <ToolOpenTextFile
                accept=".xml,.svg,.xsd,.txt"
                label={m.open}
                size="sm"
                onFile={(file) => {
                  setReadError(false)
                  void importer.read(
                    file,
                    (text) => updateSource(text, file.name),
                    () => setReadError(true)
                  )
                }}
              />
              {filename && (
                <bdi className="min-w-0 text-sm wrap-anywhere text-muted-foreground">
                  {filename}
                </bdi>
              )}
            </div>
            <Textarea
              id={sourceId}
              value={xml}
              onChange={(event) =>
                updateSource(event.currentTarget.value, filename)
              }
              aria-invalid={outcome?.kind === "invalidXml"}
              placeholder={m.pasteXml}
              dir="ltr"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              className="h-48 resize-y font-mono leading-6 placeholder:text-start lg:h-72 rtl:placeholder:text-right"
            />
            {readError && (
              <p role="alert" className="text-sm text-destructive">
                {m.readError}
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="size-4 shrink-0" aria-hidden="true" />
              <h2>
                <label htmlFor={expressionId}>{m.expression}</label>
              </h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-3">
            <Textarea
              id={expressionId}
              value={expression}
              onChange={(event) => {
                setExpression(event.currentTarget.value)
                setOutcome(null)
              }}
              aria-invalid={outcome?.kind === "invalidXPath"}
              dir="ltr"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              placeholder="//book/@id"
              className="h-24 resize-y font-mono leading-6"
            />
            <details className="min-w-0 rounded-lg border border-border px-3 py-2">
              <summary className="cursor-pointer text-sm">
                {m.namespaces}
              </summary>
              <div className="mt-3 grid gap-2">
                <Label htmlFor={namespacesId}>{m.namespaceHelp}</Label>
                <Textarea
                  id={namespacesId}
                  value={namespaces}
                  onChange={(event) => {
                    setNamespaces(event.currentTarget.value)
                    setOutcome(null)
                  }}
                  aria-invalid={outcome?.kind === "invalidNamespaces"}
                  dir="ltr"
                  placeholder="b=urn:books"
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  className="h-20 resize-y font-mono"
                />
              </div>
            </details>
            <Button
              type="button"
              disabled={!xml.trim() || !expression.trim()}
              className="justify-self-start"
              onClick={() =>
                setOutcome(evaluateXPath(xml, expression, namespaces))
              }
            >
              <Route data-icon="inline-start" aria-hidden="true" />
              {m.evaluate}
            </Button>
          </CardContent>
        </Card>
      </div>
      <XPathResults outcome={outcome} messages={m} lang={lang} />
    </div>
  )
}

export default XPathTester
