import { useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Clock3, Globe, Monitor } from "@workspace/ui/icons"

import { analyzeHeaders } from "./core/analyze"
import type english from "./messages/en.json"

export type Messages = typeof english

const EXAMPLE = `HTTP/2 200
Cache-Control: public, max-age=300, s-maxage=3600
Age: 120
ETag: "app-42"
Vary: Accept-Encoding`

type Analysis = NonNullable<ReturnType<typeof analyzeHeaders>>

export default function Client({
  messages,
  language,
}: {
  messages: Messages
  language: string
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const hasInput = source.trim().length > 0
  const result = hasInput ? analyzeHeaders(source) : undefined
  const invalidInput = hasInput && !result

  return (
    <div className="grid min-w-0 gap-5">
      <Card>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-sm font-medium">
              {messages.input}
            </label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSource(source ? "" : EXAMPLE)
                input.current?.focus()
              }}
            >
              {source ? messages.clear : messages.example}
            </Button>
          </div>
          <Textarea
            id={id}
            ref={input}
            dir="ltr"
            rows={6}
            className="font-mono"
            placeholder="Cache-Control: public, max-age=300"
            value={source}
            spellCheck={false}
            autoCapitalize="none"
            aria-invalid={invalidInput}
            aria-describedby={invalidInput ? `${id}-error` : undefined}
            onChange={(event) => setSource(event.target.value)}
          />
          {invalidInput && (
            <p
              id={`${id}-error`}
              role="status"
              className="text-sm text-destructive"
            >
              {messages.invalid}
            </p>
          )}
        </CardContent>
      </Card>
      {result && (
        <Results result={result} messages={messages} language={language} />
      )}
    </div>
  )
}

function Results({
  result,
  messages,
  language,
}: {
  result: Analysis
  messages: Messages
  language: string
}) {
  const duration = new Intl.NumberFormat(language, {
    style: "unit",
    unit: "second",
  })
  const caches = [
    { type: "browser", icon: Monitor, policy: result.browser },
    { type: "shared", icon: Globe, policy: result.shared },
  ] as const

  return (
    <>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        {caches.map(({ type, icon: Icon, policy }) => (
          <Card key={type}>
            <CardContent className="grid content-start gap-2">
              <h2 className="flex items-center gap-2 text-sm font-medium">
                <Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                {messages[type]}
              </h2>
              {policy.decision !== "noStore" && (
                <dl className="text-sm">
                  <dt className="text-muted-foreground">{messages.lifetime}</dt>
                  <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-lg leading-snug font-semibold">
                    {policy.freshness ? (
                      <>
                        <span className="tabular-nums">
                          {policy.freshness.seconds === null
                            ? messages.unknown
                            : duration.format(policy.freshness.seconds)}
                        </span>
                        <code
                          dir="ltr"
                          className="rounded bg-muted px-1.5 font-mono text-xs font-normal"
                        >
                          {policy.freshness.source}
                        </code>
                      </>
                    ) : (
                      messages.unspecified
                    )}
                  </dd>
                </dl>
              )}
              <p
                className={
                  policy.decision === "noStore"
                    ? "text-lg font-semibold"
                    : "text-sm text-muted-foreground"
                }
              >
                {messages[policy.decision]}
              </p>
              {type === "shared" && result.privateResponse && (
                <p className="text-sm text-muted-foreground">
                  {messages.privateNote}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardContent className="grid min-w-0 gap-3">
          <h2 className="flex items-center gap-2 text-sm font-medium">
            <Clock3
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            {messages.headers}
          </h2>
          {result.invalid && (
            <p className="text-sm text-destructive">{messages.malformed}</p>
          )}
          {result.fields.length ? (
            <dl className="divide-y text-sm">
              {result.fields.map(({ name, values }) => (
                <div
                  key={name}
                  className="grid min-w-0 gap-1 py-2 sm:grid-cols-[9rem_minmax(0,1fr)]"
                >
                  <dt className="font-medium" dir="ltr">
                    {name}
                  </dt>
                  <dd
                    className="min-w-0 font-mono break-all text-muted-foreground"
                    dir="ltr"
                  >
                    {values.map((value, index) => (
                      <div key={index}>{value}</div>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {messages.noHeaders}
            </p>
          )}
        </CardContent>
      </Card>
    </>
  )
}
