import { useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import { makePart, partInfo, type SplitPlan } from "./core/parts"
import type { PanelProps } from "./messages"

const PAGE_SIZE = 12

export function PartsList({
  plan,
  lang,
  messages,
}: PanelProps & { plan: SplitPlan }) {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(plan.count / PAGE_SIZE)
  const count = new Intl.NumberFormat(lang).format
  const size = fileSizeFormatter(lang)

  return (
    <>
      {pages > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            aria-disabled={page === 0 || undefined}
            className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
            onClick={() => setPage((current) => Math.max(0, current - 1))}
          >
            {messages.previous}
          </Button>
          <Button
            type="button"
            variant="outline"
            aria-disabled={page === pages - 1 || undefined}
            className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
            onClick={() =>
              setPage((current) => Math.min(pages - 1, current + 1))
            }
          >
            {messages.next}
          </Button>
          <span role="status" className="text-sm text-muted-foreground">
            {messages.page
              .replace("{page}", count(page + 1))
              .replace("{count}", count(pages))}
          </span>
        </div>
      )}
      <ul className="divide-y rounded-lg border">
        {Array.from(
          { length: Math.min(PAGE_SIZE, plan.count - page * PAGE_SIZE) },
          (_, index) => {
            const partIndex = page * PAGE_SIZE + index
            const part = partInfo(plan, partIndex)
            const label = messages.downloadPart.replace(
              "{name}",
              () => part.name
            )
            return (
              <li
                key={part.name}
                className="flex min-w-0 items-center justify-between gap-3 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="font-mono text-sm wrap-anywhere">
                    <bdi>{part.name}</bdi>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <bdi>{size(part.end - part.start)}</bdi>
                  </p>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label={label}
                  title={label}
                  className="size-11 sm:size-8"
                  onClick={() =>
                    downloadBlob(makePart(plan, partIndex), part.name)
                  }
                >
                  <Download aria-hidden="true" />
                </Button>
              </li>
            )
          }
        )}
      </ul>
    </>
  )
}
