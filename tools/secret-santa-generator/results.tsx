import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, Gift, Eye, EyeOff } from "@workspace/ui/icons"
import type { Messages } from "./client"

export function Results({
  names,
  assignments,
  m,
  lang,
  end,
}: {
  names: string[]
  assignments: Map<string, string>
  m: Messages
  lang: string
  end: () => void
}) {
  const [selected, select] = useState("")
  const [revealed, reveal] = useState(false)
  const [seen, setSeen] = useState(new Set<string>())
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus()
  }, [selected, revealed])
  useEffect(() => {
    function hide() {
      reveal(false)
    }
    document.addEventListener("visibilitychange", hide)
    window.addEventListener("pagehide", hide)
    return () => {
      document.removeEventListener("visibilitychange", hide)
      window.removeEventListener("pagehide", hide)
    }
  }, [])
  return selected ? (
    <div className="mx-auto grid w-full max-w-md justify-items-center gap-5 py-4 text-center">
      <Gift className="size-10" strokeWidth={1.5} />
      <h2
        ref={heading}
        tabIndex={-1}
        className="max-w-full text-2xl font-semibold outline-none"
      >
        <bdi>{selected}</bdi>
      </h2>
      {revealed ? (
        <div
          role="status"
          className="grid w-full min-w-0 gap-2 rounded-xl bg-muted px-4 py-6"
        >
          <p className="text-sm text-muted-foreground">{m.recipient}</p>
          <bdi className="text-3xl font-semibold">
            {assignments.get(selected)}
          </bdi>
        </div>
      ) : (
        <Button
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={() => {
            reveal(true)
            setSeen(new Set(seen).add(selected))
          }}
        >
          <Eye />
          {m.reveal}
        </Button>
      )}
      <Button
        variant={revealed ? "default" : "outline"}
        className="h-auto min-h-11 w-full whitespace-normal"
        onClick={() => {
          reveal(false)
          select("")
        }}
      >
        {revealed ? (
          <>
            <EyeOff />
            {m.hide}
          </>
        ) : (
          m.back
        )}
      </Button>
    </div>
  ) : (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          ref={heading}
          tabIndex={-1}
          className="text-xl font-semibold outline-none"
        >
          {m.choose}
        </h2>
        <span className="text-sm text-muted-foreground">
          {m.progress
            .replace("{seen}", seen.size.toLocaleString(lang))
            .replace("{total}", names.length.toLocaleString(lang))}
        </span>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-3">
        {names.map((name) => (
          <Button
            key={name}
            variant="outline"
            className="h-auto min-h-14 min-w-0 whitespace-normal"
            onClick={() => select(name)}
          >
            {seen.has(name) && (
              <>
                <Check />
                <span className="sr-only">{m.viewed}</span>
              </>
            )}
            <bdi className="min-w-0">{name}</bdi>
          </Button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{m.trust}</p>
      <details className="border-t pt-4 text-sm">
        <summary className="w-fit cursor-pointer font-medium">{m.end}</summary>
        <p className="my-3">{m.warning}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={end}
        >
          {m.reset}
        </Button>
      </details>
    </>
  )
}
