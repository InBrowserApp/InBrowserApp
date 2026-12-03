import { useCallback } from "react"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { cn } from "@workspace/ui/lib/utils"

export function PageCard({
  title,
  image,
  empty,
  zoomed,
}: {
  title: string
  image?: HTMLCanvasElement
  empty: string
  zoomed: boolean
}) {
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && image) node.replaceChildren(image)
    },
    [image]
  )
  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="px-4 py-3">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <div className="grid min-h-28 grid-cols-1 place-items-center border-t bg-muted/50 p-3 sm:p-5">
        {image ? (
          <div
            role={zoomed ? "region" : "img"}
            aria-label={title}
            dir="ltr"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The zoomed page can be scrolled with the keyboard.
            tabIndex={zoomed ? 0 : undefined}
            ref={mount}
            className={cn(
              "w-full min-w-0 [&>canvas]:block [&>canvas]:shadow-sm",
              zoomed
                ? "max-h-[min(68svh,46rem)] overflow-auto overscroll-contain group-data-[focus]/viewport:max-h-[75dvh] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [&>canvas]:mx-auto"
                : "flex justify-center [&>canvas]:h-auto [&>canvas]:max-h-[46rem] [&>canvas]:max-w-full [&>canvas]:object-contain group-data-[focus]/viewport:[&>canvas]:max-h-[75dvh]"
            )}
          />
        ) : (
          <p className="text-sm text-muted-foreground">{empty}</p>
        )}
      </div>
    </Card>
  )
}
