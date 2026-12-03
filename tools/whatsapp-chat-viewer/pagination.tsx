import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"

import type Messages from "./messages/en.json"

type Props = {
  messages: typeof Messages
  numbers: Intl.NumberFormat
  start: number
  end: number
  total: number
  onPrevious: () => void
  onNext: () => void
}

function Pagination({
  messages,
  numbers,
  start,
  end,
  total,
  onPrevious,
  onNext,
}: Props) {
  return (
    <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
      <Button
        type="button"
        size="icon-sm"
        variant="outline"
        aria-label={messages.previous}
        disabled={!start}
        onClick={onPrevious}
      >
        <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
      </Button>
      <span>
        {messages.range
          .replace("{start}", numbers.format(start + 1))
          .replace("{end}", numbers.format(end))
          .replace("{total}", numbers.format(total))}
      </span>
      <Button
        type="button"
        size="icon-sm"
        variant="outline"
        aria-label={messages.next}
        disabled={end === total}
        onClick={onNext}
      >
        <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
      </Button>
    </div>
  )
}

export { Pagination }
