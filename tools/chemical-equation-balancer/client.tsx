import { useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FilePenLine } from "@workspace/ui/icons"

import { balanceEquation } from "./core/balance"
import type { Messages } from "./types"

const example = "Fe + O2 -> Fe2O3"

export default function ChemicalEquationBalancer({
  lang,
  messages,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [source, setSource] = useState(example)
  const result = useMemo(() => balanceEquation(source), [source])
  const prefix = lang === "en" ? "" : `/${lang}`
  const equation = result.status === "ready" ? result.equation : ""

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-6 lg:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-base font-medium">
              {messages.input}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSource(example)}
            >
              {messages.example}
            </Button>
          </div>
          <Textarea
            id={id}
            dir="ltr"
            rows={3}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            placeholder={example}
            value={source}
            onChange={(event) => setSource(event.target.value)}
            aria-describedby={
              result.status !== "ready" ? `${id}-status` : undefined
            }
            className="min-h-24 resize-y font-mono"
          />
        </div>

        <section
          className="grid min-w-0 content-start gap-2"
          aria-labelledby={`${id}-result`}
        >
          <h2
            id={`${id}-result`}
            className="flex min-h-9 items-center text-base font-medium"
          >
            {messages.result}
          </h2>
          <div className="min-h-24 rounded-lg border bg-muted/35 p-3">
            {result.status === "ready" ? (
              <p dir="ltr" className="font-mono wrap-anywhere">
                {equation}
              </p>
            ) : (
              <p
                id={`${id}-status`}
                role="status"
                className="text-sm text-muted-foreground"
              >
                {messages[result.status]}
              </p>
            )}
          </div>
          {equation && (
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                key={equation}
                value={equation}
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                failedLabel={messages.copyFailed}
                className="min-h-9"
              />
              <Button
                type="button"
                className="min-h-9"
                onClick={() => {
                  const fragment = new URLSearchParams({ equation })
                  window.location.assign(
                    `${prefix}/tools/chemical-equation-editor/#${fragment}`
                  )
                }}
              >
                <FilePenLine data-icon="inline-start" aria-hidden="true" />
                {messages.openEditor}
              </Button>
            </div>
          )}
        </section>

        {result.status === "ready" && (
          <section
            className="grid min-w-0 gap-2 lg:col-span-2"
            aria-labelledby={`${id}-atoms`}
          >
            <div>
              <h2 id={`${id}-atoms`} className="text-base font-medium">
                {messages.atoms}
              </h2>
              <p className="text-sm text-muted-foreground">{messages.sides}</p>
            </div>
            <table
              aria-labelledby={`${id}-atoms`}
              className="w-full table-fixed text-sm"
            >
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="border-b p-2 text-start font-medium wrap-anywhere"
                  >
                    {messages.element}
                  </th>
                  <th
                    scope="col"
                    className="border-b p-2 text-start font-medium wrap-anywhere"
                  >
                    {messages.before}
                  </th>
                  <th
                    scope="col"
                    className="border-b p-2 text-start font-medium wrap-anywhere"
                  >
                    {messages.after}
                  </th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map(({ element, before, after }) => (
                  <tr key={element}>
                    <th
                      scope="row"
                      className="border-b p-2 text-start font-mono font-normal"
                    >
                      {element}
                    </th>
                    <td className="border-b p-2 font-mono wrap-anywhere">
                      <bdi>{before.join(" / ")}</bdi>
                    </td>
                    <td className="border-b p-2 font-mono wrap-anywhere">
                      <bdi>{after.join(" / ")}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </CardContent>
    </Card>
  )
}
