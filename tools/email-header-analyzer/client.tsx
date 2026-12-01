import { useId, useRef, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronDown, Route } from "@workspace/ui/icons"

import { analyzeTrace, messageHeaders } from "./core/trace"
import type english from "./messages/en.json"

export type Messages = typeof english

const EXAMPLE = `Received: from outbound.example.net by inbound.example.org with ESMTPS;
 Tue, 1 Dec 2026 10:00:42 +0000
Received: from mail.example.net (mail.example.net [192.0.2.25])
 by outbound.example.net with ESMTP; Tue, 1 Dec 2026 11:00:00 +0100
From: sender@example.net
To: recipient@example.org
Subject: Delivery path example`

type Trace = NonNullable<ReturnType<typeof analyzeTrace>>

export default function Client({
  messages,
  language,
}: {
  messages: Messages
  language: string
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const importer = useTextFileImport()
  const [source, setSource] = useState("")
  const [readError, setReadError] = useState(false)
  const hasInput = source.trim().length > 0
  const trace = hasInput ? analyzeTrace(source) : undefined
  const invalid = hasInput && !trace
  const issue = readError
    ? messages.readError
    : invalid
      ? messages.invalid
      : undefined
  const hint = issue ?? (trace?.hops.length === 0 ? messages.empty : undefined)

  function edit(text: string) {
    importer.cancel()
    setSource(text)
    setReadError(false)
  }

  function openFile(file: File) {
    setReadError(false)
    void importer.read(
      file,
      (text) => edit(messageHeaders(text)),
      () => setReadError(true)
    )
  }

  return (
    <div className="grid min-w-0 gap-5">
      <Card>
        <CardContent className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-sm font-medium">
              {messages.headers}
            </label>
            <div className="flex flex-wrap gap-2">
              <ToolOpenTextFile
                accept=".eml,.txt,message/rfc822,text/plain"
                label={messages.open}
                size="sm"
                onFile={openFile}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  edit(source ? "" : EXAMPLE)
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
            className="max-h-56 font-mono"
            placeholder="Received: from mail.example.net by inbound.example.org"
            value={source}
            spellCheck={false}
            autoCapitalize="none"
            aria-invalid={invalid}
            aria-describedby={hint ? `${id}-hint` : undefined}
            onChange={(event) => edit(event.target.value)}
          />
          {hint && (
            <p
              id={`${id}-hint`}
              role="status"
              className={
                issue
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {hint}
            </p>
          )}
        </CardContent>
      </Card>
      {!!trace?.hops.length && (
        <TraceResults trace={trace} messages={messages} language={language} />
      )}
    </div>
  )
}

function TraceResults({
  trace,
  messages,
  language,
}: {
  trace: Trace
  messages: Messages
  language: string
}) {
  const duration = new Intl.NumberFormat(language, {
    style: "unit",
    unit: "second",
  })
  const number = new Intl.NumberFormat(language)
  const date = new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "UTC",
  })

  return (
    <section aria-label={messages.timeline} className="grid min-w-0 gap-3">
      <h2 className="flex items-center gap-2 text-base font-semibold">
        <Route aria-hidden="true" className="size-4 text-muted-foreground" />
        {messages.timeline}
      </h2>
      <dl className="flex flex-wrap gap-x-8 gap-y-2 rounded-lg border px-4 py-3">
        <div>
          <dt className="text-sm text-muted-foreground">{messages.hops}</dt>
          <dd className="text-lg font-semibold">
            {number.format(trace.hops.length)}
          </dd>
        </div>
        {trace.hops.length > 1 && (
          <div>
            <dt className="text-sm text-muted-foreground">
              {messages.elapsed}
            </dt>
            <dd className="text-lg font-semibold">
              {trace.elapsed === null
                ? messages.unknown
                : duration.format(trace.elapsed)}
            </dd>
          </div>
        )}
      </dl>
      <ol className="grid min-w-0 gap-3">
        {trace.hops.map((hop, index) => (
          <li key={index} className="min-w-0">
            <Card>
              <CardContent className="grid min-w-0 gap-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="flex min-w-0 items-baseline gap-2 font-medium [overflow-wrap:anywhere]">
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {number.format(index + 1)}.
                    </span>
                    <span>
                      {messages.by} <bdi>{hop.by || messages.unknown}</bdi>
                    </span>
                  </h3>
                  {hop.via && (
                    <span className="max-w-full">
                      <span className="sr-only">{messages.via}</span>
                      <code
                        dir="ltr"
                        className="rounded bg-muted px-2 py-0.5 font-mono text-xs [overflow-wrap:anywhere]"
                      >
                        {hop.via}
                      </code>
                    </span>
                  )}
                </div>
                <dl className="grid min-w-0 gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">{messages.from}</dt>
                    <dd className="[overflow-wrap:anywhere]">
                      <bdi>{hop.from || messages.unknown}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{messages.time}</dt>
                    <dd>
                      {hop.at === null ? (
                        messages.unknown
                      ) : (
                        <time dateTime={new Date(hop.at).toISOString()}>
                          {date.format(hop.at)}
                        </time>
                      )}
                    </dd>
                  </div>
                  {index > 0 && (
                    <div>
                      <dt className="text-muted-foreground">
                        {messages.delay}
                      </dt>
                      <dd>
                        {hop.delay === null
                          ? messages.unknown
                          : hop.delay < 0
                            ? messages.earlier
                            : duration.format(hop.delay)}
                      </dd>
                    </div>
                  )}
                </dl>
                <details className="group border-t pt-3 text-sm">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-sm font-medium focus-visible:outline-ring">
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 group-open:rotate-180"
                    />
                    {messages.raw}
                  </summary>
                  <pre
                    dir="ltr"
                    className="mt-2 rounded-md bg-muted/50 p-3 font-mono text-xs break-all whitespace-pre-wrap"
                  >
                    {hop.raw}
                  </pre>
                </details>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}
