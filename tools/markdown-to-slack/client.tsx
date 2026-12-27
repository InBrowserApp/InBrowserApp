import {
  useCallback,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type en from "./messages/en.json"
export type Messages = typeof en
type Result = { text: string } | "error" | "none"

const sectionLimit = 3000
const panel =
  "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:row-span-3 md:grid-rows-subgrid"
const editor =
  "max-h-72 min-h-44 resize-y overflow-auto leading-6 [unicode-bidi:plaintext] md:h-64 md:max-h-none md:field-sizing-fixed"
const action =
  "h-auto min-h-10 max-w-full whitespace-normal max-[360px]:gap-1 max-[360px]:px-1"

export default function MarkdownToSlack({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [section, setSection] = useState(false)
  const [result, setResult] = useState<Result>()
  const { run, cancel } = useWorkerTask<string, string>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const readSource = useCallback((node: HTMLTextAreaElement | null) => {
    area.current = node
    if (node) setSource(node.value)
  }, [])
  function edit(value: string) {
    setResult(undefined)
    setSource(value)
  }
  const large =
    source.length > 100_000 ||
    (source.length > 50_000 && Array.from(source).length > 50_000)
  const convert = useEffectEvent((finish: (result: Result) => void) => {
    run(
      source,
      (text) => finish(text ? { text } : "none"),
      () => finish("error")
    )
  })
  useEffect(() => {
    if (large || !source.trim()) return
    let timeout: number | undefined
    const timer = window.setTimeout(() => {
      timeout = window.setTimeout(() => {
        cancel()
        setResult("error")
      }, 8000)
      convert((result) => {
        window.clearTimeout(timeout)
        setResult(result)
      })
    }, 120)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(timeout)
      cancel()
    }
  }, [source, large, cancel])
  const text = typeof result === "object" ? result.text : ""
  const length = Array.from(text).length
  const over = section && length > sectionLimit
  let output = over ? "" : text
  if (section && output) {
    output = JSON.stringify(
      { type: "section", text: { type: "mrkdwn", text, verbatim: true } },
      null,
      2
    )
  }
  const Action = source ? Eraser : BookOpen
  const status = large
    ? "large"
    : over
      ? "over"
      : typeof result === "string"
        ? result
        : !result && source.trim()
          ? "working"
          : ""
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-y-3">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.input}
          </Label>
          <Button
            type="button"
            variant={source ? "ghost" : "outline"}
            size="sm"
            className={action}
            onClick={() => {
              flushSync(() => edit(source ? "" : m.sample))
              area.current?.focus()
              if (!source) area.current?.select()
            }}
          >
            <Action data-icon="inline-start" />
            {source ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          ref={readSource}
          id={id}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className={editor}
          placeholder={m.placeholder}
          value={source}
          onChange={(event) => edit(event.currentTarget.value)}
        />
        <p className="self-center text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <div className={panel}>
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "-out"} className="text-base leading-snug">
            {m.output}
          </Label>
          <Label className="min-h-9 cursor-pointer leading-snug">
            <Checkbox
              checked={section}
              onCheckedChange={(value) => setSection(value === true)}
            />
            {m.section}
          </Label>
        </div>
        <Textarea
          id={id + "-out"}
          readOnly
          spellCheck={false}
          className={editor + " font-mono text-sm"}
          dir="ltr"
          placeholder={source ? undefined : m.empty}
          value={output}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="status"
            className="min-w-0 flex-1 basis-36 text-sm text-muted-foreground"
          >
            {text && (
              <p>
                {m.length}{" "}
                <bdi>
                  {length.toLocaleString(lang)}
                  {section && " / " + sectionLimit.toLocaleString(lang)}
                </bdi>
              </p>
            )}
            {status && (
              <p
                className={
                  status === "large" || status === "over" || status === "error"
                    ? "text-destructive"
                    : undefined
                }
              >
                {m[status]}
              </p>
            )}
          </div>
          <ToolCopyButton
            key={output}
            value={output}
            variant="default"
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className={action}
          />
        </div>
      </div>
    </div>
  )
}
