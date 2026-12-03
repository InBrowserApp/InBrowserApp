import { useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Check } from "@workspace/ui/icons"
import type { Coverage } from "./core/coverage"
import type { Messages } from "./messages"

const pageSize = 60

export function Results({
  coverage,
  busy,
  messages: m,
  lang,
}: {
  coverage: Coverage
  busy: boolean
  messages: Messages
  lang: string
}) {
  const { checked, covered, missing } = coverage
  const [limit, setLimit] = useState(pageSize)
  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])
  return (
    <ToolPanelCard aria-busy={busy}>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
        <CardTitle>
          <h2>{m.results}</h2>
        </CardTitle>
        {missing.length > 0 && (
          <ToolCopyButton
            value={() => missing.map(({ character }) => character).join("")}
            disabled={busy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="min-h-10"
          />
        )}
      </CardHeader>
      <ToolPanelCardContent padding="none">
        {checked > 0 && (
          <dl className="grid grid-cols-3 gap-2 border-y bg-muted/20 px-3 py-3 sm:px-4">
            {(
              [
                ["checked", checked],
                ["covered", covered],
                ["missing", missing.length],
              ] as const
            ).map(([key, count]) => (
              <div key={key} className="flex min-w-0 flex-col">
                <dt className="text-xs wrap-anywhere text-muted-foreground">
                  {m[key]}
                </dt>
                <dd className="mt-auto pt-1 text-base font-semibold tabular-nums">
                  <bdi>{number.format(count)}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {missing.length > 0 ? (
          <div className="space-y-3 px-3 py-3 sm:px-4">
            <ul
              role="list"
              className="grid grid-cols-[repeat(auto-fill,minmax(7.25rem,1fr))] gap-2"
            >
              {missing
                .slice(0, limit)
                .map(({ character, codePoint, occurrences }) => (
                  <li
                    key={codePoint}
                    className="min-w-0 rounded-lg border px-2 py-2.5 text-center"
                  >
                    <bdi className="block text-2xl leading-9">
                      {/\p{M}/u.test(character) ? `◌${character}` : character}
                    </bdi>
                    <bdi dir="ltr" className="block font-mono text-xs">
                      {codePoint}
                    </bdi>
                    <p className="mt-1 text-xs wrap-anywhere text-muted-foreground">
                      {m.occurrences} <bdi>{number.format(occurrences)}</bdi>
                    </p>
                  </li>
                ))}
            </ul>
            {missing.length > limit && (
              <div className="text-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLimit(limit + pageSize)}
                >
                  {m.showMore}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <p
            role="status"
            className="flex items-center justify-center gap-2 px-4 py-8 text-center text-sm text-muted-foreground"
          >
            {checked > 0 && (
              <Check className="size-4 shrink-0" aria-hidden="true" />
            )}
            {checked ? m.allCovered : m.noCharacters}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
