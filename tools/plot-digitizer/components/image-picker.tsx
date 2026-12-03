import { Button } from "@workspace/ui/components/ui/button"
import { ChartSpline, ImageUp, Play } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type Messages from "../messages/en.json"

type Props = {
  messages: typeof Messages
  example: string
  draggingOver: boolean
  onChoose: () => void
  onExample: () => void
}

export function ImagePicker({
  messages: m,
  example,
  draggingOver,
  onChoose,
  onExample,
}: Props) {
  return (
    <section
      className={cn(
        "grid items-center gap-6 rounded-xl border border-dashed bg-card p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:p-9",
        draggingOver && "border-ring bg-muted/45"
      )}
    >
      <div className="space-y-4">
        <div className="grid size-11 place-items-center rounded-xl border bg-muted text-muted-foreground">
          <ChartSpline aria-hidden="true" className="size-5" />
        </div>
        <div className="space-y-2">
          <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            {m.uploadTitle}
          </h2>
          <p className="text-sm text-muted-foreground">{m.uploadHint}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="lg" onClick={onChoose}>
            <ImageUp aria-hidden="true" />
            {m.chooseImage}
          </Button>
          <Button type="button" size="lg" variant="outline" onClick={onExample}>
            <Play aria-hidden="true" />
            {m.tryExample}
          </Button>
        </div>
      </div>
      <img
        src={example}
        alt={m.exampleName}
        width={1440}
        height={880}
        className="block h-auto w-full rounded-lg border bg-white shadow-sm"
      />
    </section>
  )
}
