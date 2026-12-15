import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser, Shuffle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readList, shuffle } from "./core/list"
import type english from "./messages/en.json"

export type Messages = typeof english

const panelClass =
  "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:row-span-4 md:grid-rows-subgrid"
const areaClass =
  "field-sizing-fixed min-h-40 resize-y leading-relaxed sm:min-h-48"
const actionClass = "h-auto min-h-11 max-w-full whitespace-normal"

export default function ListRandomizer({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const outputRef = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [draw, setDraw] = useState<{ items: string[]; round: number } | null>(
    null
  )
  const [numbered, setNumbered] = useState(false)
  const ActionIcon = text ? Eraser : BookOpen
  const entries = useMemo(() => readList(text), [text])
  const output = useMemo(() => {
    if (!draw) return ""
    if (!numbered) return draw.items.join("\n")
    const number = new Intl.NumberFormat(lang, { useGrouping: false })
    return draw.items
      .map((item, i) => number.format(i + 1) + ". " + item)
      .join("\n")
  }, [draw, numbered, lang])

  function change(value: string) {
    setText(value)
    setDraw(null)
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-y-3">
      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "input"} className="text-base leading-snug">
            {m.input.replace("{count}", entries.length.toLocaleString(lang))}
          </Label>
          <Button
            type="button"
            size="sm"
            variant={text ? "ghost" : "outline"}
            className={actionClass}
            onClick={() => {
              change(text ? "" : m.items)
              inputRef.current?.focus()
            }}
          >
            <ActionIcon data-icon="inline-start" />
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id + "input"}
          ref={inputRef}
          className={areaClass}
          dir={text ? "auto" : undefined}
          placeholder={m.items}
          autoComplete="off"
          spellCheck={false}
          aria-describedby={id + "hint"}
          value={text}
          onChange={(event) => change(event.currentTarget.value)}
        />
        <p
          id={id + "hint"}
          className="self-center text-sm text-muted-foreground"
        >
          {entries.length === 1 ? m.needMore : m.hint}
        </p>
        <Button
          type="button"
          className={actionClass + " self-end"}
          disabled={entries.length < 2}
          onClick={() => {
            setDraw({ items: shuffle(entries), round: (draw?.round ?? 0) + 1 })
            outputRef.current?.scrollTo(0, 0)
          }}
        >
          <Shuffle data-icon="inline-start" />
          {draw ? m.again : m.shuffle}
        </Button>
      </div>
      <div className={panelClass}>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "output"} className="text-base leading-snug">
            {m.output}
          </Label>
          <span role="status" className="text-sm text-muted-foreground">
            {draw
              ? m.round.replace("{number}", draw.round.toLocaleString(lang))
              : null}
          </span>
        </div>
        <Textarea
          ref={outputRef}
          id={id + "output"}
          className={areaClass}
          dir={output ? "auto" : undefined}
          placeholder={m.empty}
          readOnly
          spellCheck={false}
          value={output}
        />
        <Label className="min-h-7 cursor-pointer justify-self-start leading-snug">
          <Checkbox
            checked={numbered}
            onCheckedChange={(value) => setNumbered(value === true)}
          />
          {m.numbered}
        </Label>
        <div className="flex flex-wrap items-center gap-2">
          <ToolCopyButton
            key={String(numbered) + draw?.round}
            value={output}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className={actionClass + " grow"}
          />
          <Button
            type="button"
            variant="outline"
            className={actionClass + " grow"}
            disabled={!output}
            onClick={() =>
              downloadBlob(
                new Blob([output], { type: "text/plain;charset=utf-8" }),
                "shuffled-list.txt"
              )
            }
          >
            <Download data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      </div>
    </div>
  )
}
