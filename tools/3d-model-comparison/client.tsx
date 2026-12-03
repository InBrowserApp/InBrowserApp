import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { lazy, Suspense, useMemo } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Measurements } from "./measurements"
import { SideInput, useSide } from "./side"

import type Messages from "./messages/en.json"
import type { ComparisonPair } from "./viewport"

const Preview = lazy(() => import("./preview"))

export default function Comparison({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof Messages
}) {
  const original = useSide()
  const revised = useSide()
  const { model: originalModel, unit: originalUnit, zUp: originalUp } = original
  const { model: revisedModel, unit: revisedUnit, zUp: revisedUp } = revised
  const sides = useMemo<ComparisonPair>(
    () => [
      { model: originalModel, unit: originalUnit, zUp: originalUp },
      { model: revisedModel, unit: revisedUnit, zUp: revisedUp },
    ],
    [
      originalModel,
      originalUnit,
      originalUp,
      revisedModel,
      revisedUnit,
      revisedUp,
    ]
  )

  function example() {
    const files = import("./example").then(({ comparisonExamples }) =>
      comparisonExamples()
    )
    void original.open(files.then(([first]) => first))
    void revised.open(files.then(([, second]) => second))
  }

  return (
    <ExpandableWorkspace
      label={m.preview}
      messages={m}
      active={Boolean(originalModel || revisedModel)}
    >
      <div className="grid min-w-0 gap-4">
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-4">
          <SideInput label={m.original} side={original} messages={m} />
          <SideInput label={m.revised} side={revised} messages={m} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
          <Button
            type="button"
            variant="outline"
            className="min-h-11 sm:min-h-0"
            onClick={example}
          >
            {m.example}
          </Button>
        </div>
        {(originalModel || revisedModel) && (
          <>
            <Suspense
              fallback={
                <p role="status" className="text-sm text-muted-foreground">
                  {m.loading}
                </p>
              }
            >
              <Preview sides={sides} messages={m} />
            </Suspense>
            <Measurements sides={sides} lang={lang} messages={m} />
          </>
        )}
      </div>
    </ExpandableWorkspace>
  )
}
