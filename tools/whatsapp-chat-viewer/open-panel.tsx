import { Button } from "@workspace/ui/components/ui/button"
import { Lock, MessagesSquare, Upload } from "@workspace/ui/icons"
import type Messages from "./messages/en.json"

type Props = {
  busy: boolean
  messages: typeof Messages
  onOpen: () => void
  onSample: () => void
}

function OpenPanel({ busy, messages, onOpen, onSample }: Props) {
  return (
    <div className="p-3 sm:p-5">
      <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-xl border border-dashed border-teal-700/35 bg-teal-50/65 px-4 py-9 text-center sm:py-12 dark:border-teal-400/35 dark:bg-teal-950/30">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-teal-700/15 bg-background text-teal-700 shadow-xs dark:border-teal-400/25 dark:text-teal-300">
          <MessagesSquare aria-hidden="true" className="size-7" />
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button type="button" onClick={onOpen} disabled={busy}>
              <Upload aria-hidden="true" data-icon="inline-start" />
              {messages.open}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onSample}
              disabled={busy}
            >
              {messages.sample}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{messages.drop}</p>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <Lock aria-hidden="true" className="size-3.5 shrink-0" />
        {messages.privacy}
      </p>
    </div>
  )
}

export { OpenPanel }
