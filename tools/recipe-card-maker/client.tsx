import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Undo2,
  ZoomIn,
  ZoomOut,
  Printer,
} from "@workspace/ui/icons"
import { blank, cards, layout, type Recipe } from "./core/layout"
import type english from "./messages/en.json"
import { Card } from "./card"
import "./card.css"

export type Messages = typeof english
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function RecipeCardMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(blank)
  const [size, setSize] = useState<keyof typeof cards>("large")
  const [restore, setRestore] = useState<Recipe>()
  const [zoom, setZoom] = useState(false)
  const [paper, setPaper] = useState("a4")
  const [page, setPage] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const recipe = useMemo(
    () => ({
      ...input,
      name: input.name.trim(),
      serves: input.serves.trim(),
      time: input.time.trim(),
    }),
    [input]
  )
  const result = useMemo(
    () => (ready ? layout(recipe, size, lang, m.serves, m.time) : undefined),
    [recipe, size, lang, m, ready]
  )
  const error = result?.error
  const empty = Object.values(input).every((v) => !v.trim())
  const { perSheet } = cards[size]
  const total = result?.count ?? 1
  const printCount = empty ? perSheet : total
  const index = Math.min(page, total - 1)
  function card(i: number) {
    return (
      <Card key={i} input={recipe} lang={lang} m={m} i={i} result={result} />
    )
  }
  function field(k: keyof Recipe) {
    const bad =
      result?.field === k ||
      ((error === "limit" || error === "overflow") &&
        (k === "ingredients" || k === "steps"))
    const props = {
      value: input[k],
      "aria-invalid": bad,
      "aria-describedby": bad ? id : undefined,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        setRestore(undefined)
        setInput({ ...input, [k]: e.target.value })
      },
    }
    return (
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        {m[k]}
        {k === "ingredients" || k === "steps" ? (
          <Textarea
            {...props}
            className="max-h-48 min-h-24 text-base font-normal"
          />
        ) : (
          <Input {...props} className="h-11 text-base font-normal" />
        )}
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      data-tool="recipe-card-maker"
      className="grid min-w-0 items-start gap-5 wrap-anywhere lg:grid-cols-[2fr_3fr]"
    >
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.editor}</h2>
          {restore && (
            <Button
              className={button}
              size="sm"
              variant="outline"
              onClick={() => {
                setInput(restore)
                setRestore(undefined)
              }}
            >
              <Undo2 />
              {m.undo}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setPage(0)
              setRestore(empty ? undefined : input)
              setInput(
                empty
                  ? {
                      name: m.sampleName,
                      serves: m.sampleServes,
                      time: m.sampleTime,
                      ingredients: m.sampleIngredients,
                      steps: m.sampleSteps,
                    }
                  : blank
              )
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("name")}
        <div className="grid grid-cols-2 items-end gap-3">
          {field("serves")}
          {field("time")}
        </div>
        {field("ingredients")}
        {field("steps")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <div className="@container grid min-w-0 gap-3">
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.size}
            <select
              className={select}
              value={size}
              onChange={(e) => {
                setPage(0)
                setSize(e.target.value === "small" ? "small" : "large")
              }}
            >
              <option value="large">{m.large}</option>
              <option value="small">{m.small}</option>
            </select>
          </label>
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.paper}
            <select
              className={select}
              value={paper}
              onChange={(e) => setPaper(e.target.value)}
            >
              <option value="a4">A4</option>
              <option value="letter">US Letter</option>
            </select>
          </label>
        </div>
        {error ? (
          <p id={id} role="alert" className="text-destructive">
            {m[error]}
          </p>
        ) : (
          <>
            <div className="flex min-h-11 items-center justify-between gap-1">
              <p className="text-sm" role="status">
                {empty
                  ? m.blank
                  : m.count
                      .replace("{index}", String(index + 1))
                      .replace("{total}", String(total))}
              </p>
              <Button
                variant="outline"
                size="icon"
                className="ms-auto @min-[40rem]:hidden"
                aria-label={zoom ? m.zoomOut : m.zoomIn}
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </Button>
              {total > 1 && (
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label={m.previous}
                    disabled={!index}
                    onClick={() => setPage(index - 1)}
                  >
                    <ChevronLeft className="rtl:rotate-180" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label={m.next}
                    disabled={index === total - 1}
                    onClick={() => setPage(index + 1)}
                  >
                    <ChevronRight className="rtl:rotate-180" />
                  </Button>
                </div>
              )}
            </div>
            <div className="overflow-x-auto rounded-lg border bg-muted p-3">
              <div className={zoom ? "@max-[40rem]:min-w-[38rem]" : undefined}>
                {card(index)}
              </div>
            </div>
          </>
        )}
        <Button
          className={button}
          disabled={!!error}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.instructions}</p>
      </div>
      {ready &&
        !error &&
        createPortal(
          <div
            className="recipe-print"
            aria-hidden="true"
            data-paper={paper}
            data-small={size === "small"}
          >
            {Array.from(
              { length: Math.ceil(printCount / perSheet) },
              (_, p) => (
                <div key={p} className="recipe-page">
                  {Array.from(
                    { length: Math.min(perSheet, printCount - p * perSheet) },
                    (_, j) => card(p * perSheet + j)
                  )}
                </div>
              )
            )}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
