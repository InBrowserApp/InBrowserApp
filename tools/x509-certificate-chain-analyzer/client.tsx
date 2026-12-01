import { useId, useRef, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileCheck, Link2 } from "@workspace/ui/icons"

import { inspectChain } from "./core/chain"
import { EXAMPLE } from "./example"
import type english from "./messages/en.json"

export type Messages = typeof english

type Chain = Awaited<ReturnType<typeof inspectChain>>
type Analysis =
  | { status: "checking" | "invalid" | "readError" }
  | { status: "checked"; chain: Chain }

export default function Client({
  messages,
  language,
}: {
  messages: Messages
  language: string
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const request = useRef(0)
  const importer = useTextFileImport()
  const [source, setSource] = useState("")
  const [analysis, setAnalysis] = useState<Analysis>()
  const error =
    analysis?.status === "invalid" || analysis?.status === "readError"
      ? analysis.status
      : undefined

  function edit(text: string) {
    importer.cancel()
    request.current++
    setSource(text)
    setAnalysis(undefined)
  }

  async function check(text: string) {
    const revision = ++request.current
    setAnalysis({ status: "checking" })
    try {
      const chain = await inspectChain(text)
      if (revision === request.current)
        setAnalysis({ status: "checked", chain })
    } catch {
      if (revision === request.current) setAnalysis({ status: "invalid" })
    }
  }

  function loadBundle(text: string) {
    edit(text)
    void check(text)
  }

  function openFile(file: File) {
    void importer.read(file, loadBundle, () => {
      request.current++
      setAnalysis({ status: "readError" })
    })
  }

  return (
    <div className="grid min-w-0 gap-5">
      <Card>
        <CardContent className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-sm font-medium">
              {messages.bundle}
            </label>
            <div className="flex flex-wrap gap-2">
              <ToolOpenTextFile
                accept=".pem,.crt,.txt,application/x-pem-file"
                label={messages.open}
                size="sm"
                onFile={openFile}
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  if (source) edit("")
                  else loadBundle(EXAMPLE)
                  editor.current?.focus()
                }}
              >
                {source ? messages.clear : messages.example}
              </Button>
            </div>
          </div>
          <Textarea
            id={id}
            ref={editor}
            dir="ltr"
            rows={6}
            className="max-h-72 font-mono"
            value={source}
            placeholder="-----BEGIN CERTIFICATE-----"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={error === "invalid"}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={(event) => edit(event.target.value)}
          />
          {error && (
            <p
              id={`${id}-error`}
              role="alert"
              className="text-sm text-destructive"
            >
              {messages[error]}
            </p>
          )}
          <div>
            <Button
              type="button"
              disabled={!source.trim() || analysis?.status === "checking"}
              onClick={() => void check(source)}
            >
              <FileCheck aria-hidden="true" data-icon="inline-start" />
              {analysis?.status === "checking"
                ? messages.checking
                : messages.check}
            </Button>
          </div>
        </CardContent>
      </Card>
      {analysis?.status === "checked" && (
        <ChainResults
          chain={analysis.chain}
          language={language}
          messages={messages}
        />
      )}
    </div>
  )
}

function ChainResults({
  chain,
  messages,
  language,
}: {
  chain: Chain
  messages: Messages
  language: string
}) {
  const format = new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  })
  return (
    <section aria-label={messages.results} className="grid min-w-0 gap-3">
      <h2 className="flex items-center gap-2 text-base font-semibold">
        <Link2 aria-hidden="true" className="size-4 text-muted-foreground" />
        {messages.results}
      </h2>
      <ol className="grid min-w-0 gap-3">
        {chain.map((item, index) => (
          <li key={index} className="min-w-0">
            <Card>
              <CardContent className="grid min-w-0 gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex min-w-0 items-baseline gap-2 font-medium [overflow-wrap:anywhere]">
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {index + 1}.
                    </span>
                    <bdi>{item.subject || messages.unnamed}</bdi>
                  </h3>
                  <Badge
                    variant={
                      item.validity === "current" ? "secondary" : "destructive"
                    }
                  >
                    {messages[item.validity]}
                  </Badge>
                </div>
                <dl className="grid min-w-0 gap-2 text-sm sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">{messages.issuer}</dt>
                    <dd className="[overflow-wrap:anywhere]">
                      <bdi>{item.issuer || messages.unnamed}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">
                      {messages.validFrom}
                    </dt>
                    <dd>
                      <time dateTime={item.notBefore.toISOString()}>
                        {format.format(item.notBefore)}
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">
                      {messages.validUntil}
                    </dt>
                    <dd>
                      <time dateTime={item.notAfter.toISOString()}>
                        {format.format(item.notAfter)}
                      </time>
                    </dd>
                  </div>
                </dl>
                <p className="border-t pt-3 text-sm font-medium">
                  {messages[item.link]}
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}
