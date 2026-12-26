import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import type { Schedule } from "./core/schedule"
import type english from "./messages/en.json"

export function PathBrowser({
  result,
  m,
  fmt,
}: {
  result: Schedule
  m: typeof english
  fmt: Intl.NumberFormat
}) {
  const [index, setIndex] = useState(0n)
  return (
    <>
      <h2 className="font-medium">{m.path}</h2>
      <div aria-live="polite" className="grid min-w-0 gap-3">
        <ol className="flex min-w-0 flex-wrap items-center gap-2">
          {result.pathAt(index).map((name, i) => (
            <li key={name} className="flex min-w-0 items-center gap-2">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="text-muted-foreground rtl:rotate-180"
                >
                  →
                </span>
              )}
              <bdi className="min-w-0 rounded-md bg-muted px-2.5 py-1.5 text-sm font-medium">
                {name}
              </bdi>
            </li>
          ))}
        </ol>
        {result.paths > 1n && (
          <p className="text-sm text-muted-foreground">
            {m.position
              .replace("{index}", fmt.format(index + 1n))
              .replace("{count}", fmt.format(result.paths))}
          </p>
        )}
      </div>
      {result.paths > 1n && (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={!index}
            onClick={() => setIndex(index - 1n)}
          >
            {m.previous}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={index === result.paths - 1n}
            onClick={() => setIndex(index + 1n)}
          >
            {m.next}
          </Button>
        </div>
      )}
    </>
  )
}
