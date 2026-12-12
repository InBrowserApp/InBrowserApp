import { useState, useRef, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, Download, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./types"
import type { Result } from "./core/repair"

const added =
  "bg-emerald-100 text-emerald-950 underline dark:bg-emerald-950 dark:text-emerald-100"
const removed =
  "bg-rose-100 text-rose-950 line-through dark:bg-rose-950 dark:text-rose-100"

export function Output({
  result,
  messages: m,
}: {
  result: Exclude<Result, { kind: "failed" }>
  messages: Messages
}) {
  const [show, setShow] = useState(false)
  const changes = result.kind === "repaired" && result.changes
  const preview = useRef<HTMLPreElement>(null)
  useEffect(() => {
    const box = preview.current!
    const edit = box.querySelector<HTMLElement>("ins,del")
    if (edit && edit.offsetTop > box.clientHeight)
      box.scrollTop = edit.offsetTop - box.clientHeight / 2
    else box.scrollTop = 0
  }, [show])
  const warning = result.kind === "repaired" && result.string
  const Icon = warning ? TriangleAlert : Check
  return (
    <>
      <pre
        ref={preview}
        dir="ltr"
        aria-label={show ? m.changes : m.output}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to scroll long JSON.
        tabIndex={0}
        className="relative h-64 overflow-auto rounded-md border bg-muted/25 px-2.5 py-2 font-mono text-sm leading-6 wrap-anywhere whitespace-pre-wrap sm:h-80"
      >
        {show && changes
          ? changes.map(({ value, added: isAdded, removed: isRemoved }, i) =>
              isAdded ? (
                <ins key={i} className={added}>
                  {value}
                </ins>
              ) : isRemoved ? (
                <del key={i} className={removed}>
                  {value}
                </del>
              ) : (
                value
              )
            )
          : result.text}
      </pre>
      <div role="status" className="flex items-start gap-2 text-sm">
        <Icon
          aria-hidden="true"
          className={
            warning
              ? "mt-0.5 size-4 shrink-0 text-amber-600"
              : "mt-0.5 size-4 shrink-0 text-green-700 dark:text-green-400"
          }
        />
        {warning ? m.string : m[result.kind]}
      </div>
      {changes ? (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <label className="inline-flex min-h-9 cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={show}
              onChange={(e) => setShow(e.currentTarget.checked)}
            />
            {m.changes}
          </label>
          {show && (
            <>
              <span className={added}>{m.added}</span>
              <span className={removed}>{m.removed}</span>
            </>
          )}
        </div>
      ) : (
        result.kind === "repaired" && (
          <p className="text-sm text-muted-foreground">{m.noDiff}</p>
        )
      )}
      <div className="flex flex-wrap gap-2">
        <ToolCopyButton
          value={() => {
            setShow(false)
            return result.text
          }}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          className="h-auto min-h-11 whitespace-normal sm:min-h-9"
          variant="default"
        />
        <Button
          className="h-auto min-h-11 whitespace-normal sm:min-h-9"
          variant="outline"
          onClick={() =>
            downloadBlob(
              new Blob([result.text], {
                type: "application/json;charset=utf-8",
              }),
              "repaired.json"
            )
          }
        >
          <Download aria-hidden="true" />
          {m.download}
        </Button>
      </div>
    </>
  )
}
