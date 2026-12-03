import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronDown, ScanText } from "@workspace/ui/icons"
import { example } from "./example"
import { inspectResponse } from "./inspect"
import type { Field, Inspection } from "./inspect"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "guide">

function Fields({ fields }: { fields: Field[] }) {
  return (
    <dl className="divide-y">
      {fields.map(({ label, values }) =>
        values.length ? (
          <div
            key={label}
            className="grid gap-1 py-2.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-3"
          >
            <dt className="font-mono text-xs font-medium wrap-anywhere text-muted-foreground">
              <bdi dir="ltr">{label}</bdi>
            </dt>
            <dd className="space-y-1 font-mono text-sm wrap-anywhere">
              {values.map((value, index) => (
                <div key={index}>
                  <bdi>{value}</bdi>
                </div>
              ))}
            </dd>
          </div>
        ) : null
      )}
    </dl>
  )
}

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [input, setInput] = useState("")
  const [result, setResult] = useState<Inspection>()
  const canInspect = input.trim().length > 0
  const numberFormat = new Intl.NumberFormat(lang)
  const report = result && !("error" in result) ? result : undefined
  const error = result && "error" in result ? messages[result.error] : undefined

  function loadExample() {
    setInput(example)
    setResult(inspectResponse(example))
  }

  return (
    <div className="grid gap-5">
      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card>
          <CardContent>
            <form
              className="grid gap-3"
              onSubmit={(event) => {
                event.preventDefault()
                if (canInspect) setResult(inspectResponse(input))
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-2">
                <label htmlFor={id} className="font-medium">
                  {messages.inputLabel}
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={loadExample}
                >
                  {messages.sample}
                </Button>
              </div>
              <p id={`${id}-hint`} className="text-sm text-muted-foreground">
                {messages.inputHelp}
              </p>
              <Textarea
                id={id}
                dir="ltr"
                rows={8}
                spellCheck={false}
                autoComplete="off"
                className="field-sizing-fixed max-h-96 min-h-44 resize-y font-mono"
                aria-describedby={
                  error ? `${id}-hint ${id}-error` : `${id}-hint`
                }
                aria-invalid={Boolean(error)}
                value={input}
                onChange={(event) => {
                  setInput(event.currentTarget.value)
                  setResult(undefined)
                }}
              />
              {error ? (
                <p
                  role="alert"
                  id={`${id}-error`}
                  className="text-sm text-destructive"
                >
                  {error}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={!canInspect}>
                  <ScanText aria-hidden="true" /> {messages.inspect}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={!input}
                  onClick={() => {
                    setInput("")
                    setResult(undefined)
                  }}
                >
                  {messages.clear}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="gap-2" aria-live="polite">
          <CardHeader>
            <h2 className="font-semibold">{messages.summary}</h2>
          </CardHeader>
          <CardContent>
            {report ? (
              <>
                <Fields fields={report.fields} />
                {report.encrypted || !report.assertions.length ? (
                  <p className="pt-2 text-sm text-muted-foreground">
                    {report.encrypted
                      ? messages.encrypted
                      : messages.noAssertions}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{messages.empty}</p>
            )}
          </CardContent>
        </Card>
      </div>

      {report?.assertions.map((assertion, index) => (
        <Card key={index} className="gap-2">
          <CardHeader>
            <h2 className="font-semibold">
              {messages.assertion.replace(
                "{number}",
                numberFormat.format(index + 1)
              )}
            </h2>
          </CardHeader>
          <CardContent className="grid items-start gap-4 lg:grid-cols-2">
            <Fields fields={assertion.fields} />
            {assertion.confirmations.length ? (
              <div className="grid min-w-0 gap-3">
                {assertion.confirmations.map(
                  (confirmation, confirmationIndex) => (
                    <div
                      key={confirmationIndex}
                      className="rounded-lg border bg-muted/30 px-3 py-2"
                    >
                      <h3 className="pt-1 text-sm font-medium">
                        {messages.confirmation.replace(
                          "{number}",
                          numberFormat.format(confirmationIndex + 1)
                        )}
                      </h3>
                      <Fields fields={confirmation} />
                    </div>
                  )
                )}
              </div>
            ) : null}
          </CardContent>
        </Card>
      ))}

      {report ? (
        <Card className="gap-0 py-0">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 font-semibold focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              {messages.xml}
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 group-open:rotate-180"
              />
            </summary>
            <div className="grid gap-3 px-5 pb-5">
              <ToolCopyButton
                value={report.xml}
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                className="justify-self-end"
              />
              <pre
                dir="ltr"
                role="region"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through the XML.
                tabIndex={0}
                aria-label={messages.xml}
                className="max-h-96 overflow-auto rounded-lg border bg-muted/30 p-3 text-left text-xs wrap-anywhere whitespace-pre-wrap focus-visible:ring-2 focus-visible:ring-ring"
              >
                <code>{report.xml}</code>
              </pre>
            </div>
          </details>
        </Card>
      ) : null}
    </div>
  )
}
