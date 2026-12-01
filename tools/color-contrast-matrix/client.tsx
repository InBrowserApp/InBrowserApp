import { useId, useMemo, useState } from "react"
import { textContrastThresholds } from "@workspace/color-contrast"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Plus } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import {
  contrastMatrix,
  displayedRatio,
  examplePalette,
  matrixCsv,
  readPalette,
} from "./core/matrix"
import { ContrastMatrixTable, Swatch, type Cell } from "./matrix-table"
import type { Messages } from "./messages"

type Target = keyof typeof textContrastThresholds
const targets = Object.keys(textContrastThresholds) as Target[]

export default function ColorContrastMatrix({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const paletteId = useId()
  const targetId = useId()
  const axesId = useId()
  const [source, setSource] = useState(examplePalette)
  const [picker, setPicker] = useState("#6366f1")
  const [duplicate, setDuplicate] = useState(false)
  const [target, setTarget] = useState<Target>("aaNormal")
  const [pair, setPair] = useState<readonly [string, string] | null>(null)

  const { colors, invalid, overLimit } = useMemo(
    () => readPalette(source),
    [source]
  )
  const ratios = useMemo(
    () => (colors.length >= 2 && !overLimit ? contrastMatrix(colors) : null),
    [colors, overLimit]
  )
  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const minimum = textContrastThresholds[target]
  const decimal = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const ratioFormatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const formatRatio = (ratio: number) =>
    ratioFormatter.format(displayedRatio(ratio))

  const row = pair ? colors.indexOf(pair[0]) : -1
  const column = pair ? colors.indexOf(pair[1]) : -1
  const selected: Cell =
    row >= 0 && column >= 0 ? { row, column } : { row: 1, column: 0 }
  const result = ratios && {
    ratios,
    foreground: colors[selected.row]!,
    background: colors[selected.column]!,
    ratio: ratios[selected.row]![selected.column]!,
  }
  const paletteError = overLimit
    ? m.tooManyColors
    : invalid
      ? m.invalidColors
      : ""
  const largeText = target === "aaLarge" || target === "aaaLarge"

  function updatePalette(value: string) {
    setSource(value)
    setDuplicate(false)
  }

  function addColor() {
    const picked = picker.toUpperCase()
    if (colors.includes(picked)) {
      setDuplicate(true)
      return
    }
    updatePalette([source.trimEnd(), picked].filter(Boolean).join("\n"))
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <ToolPanelCard className="h-auto">
        <ToolPanelCardContent className="gap-4">
          <Field className="gap-2">
            <FieldLabel htmlFor={paletteId}>{m.palette}</FieldLabel>
            <Textarea
              id={paletteId}
              spellCheck={false}
              dir="ltr"
              value={source}
              placeholder={m.palettePlaceholder}
              onChange={(event) => updatePalette(event.currentTarget.value)}
              aria-invalid={Boolean(paletteError)}
              aria-describedby={`${paletteId}-hint${paletteError ? ` ${paletteId}-error` : ""}`}
              className="field-sizing-fixed h-39 min-h-28 resize-y font-mono"
            />
            <FieldDescription id={`${paletteId}-hint`}>
              {m.paletteHint}
            </FieldDescription>
            {paletteError && !overLimit ? (
              <FieldError id={`${paletteId}-error`}>{paletteError}</FieldError>
            ) : null}
          </Field>
          <div className="grid gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Input
                type="color"
                aria-label={m.pickColor}
                className="size-9 cursor-pointer p-1"
                value={picker}
                onChange={(event) => {
                  setPicker(event.currentTarget.value)
                  setDuplicate(false)
                }}
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={addColor}
              >
                <Plus data-icon="inline-start" />
                {m.addColor}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  updatePalette(examplePalette)
                  setPair(null)
                }}
              >
                {m.example}
              </Button>
            </div>
            {duplicate ? (
              <p role="status" className="text-sm text-muted-foreground">
                {m.duplicateColor}
              </p>
            ) : null}
          </div>
          <Field className="gap-2">
            <FieldLabel htmlFor={targetId}>{m.target}</FieldLabel>
            <Select
              dir={direction}
              value={target}
              onValueChange={(value) => setTarget(value as Target)}
            >
              <SelectTrigger id={targetId} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {targets.map((item) => (
                  <SelectItem key={item} value={item}>
                    {m[item]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription>
              {m.minimum.replace("{ratio}", decimal.format(minimum))}
            </FieldDescription>
          </Field>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <ToolPanelCard className="min-w-0">
        <ToolPanelCardContent className="gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.matrix}</h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!result}
              onClick={() => {
                if (!result) return
                const csv = matrixCsv(
                  `${m.textColor} / ${m.backgroundColor}`,
                  colors,
                  result.ratios
                )
                downloadBlob(
                  new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
                  "color-contrast-matrix.csv"
                )
              }}
            >
              <Download data-icon="inline-start" />
              {m.downloadCsv}
            </Button>
          </div>
          {result ? (
            <>
              <p id={axesId} className="text-sm text-muted-foreground">
                {m.axes}
              </p>
              <ContrastMatrixTable
                colors={colors}
                ratios={result.ratios}
                descriptionId={axesId}
                minimum={minimum}
                formatRatio={formatRatio}
                selected={selected}
                onSelect={(cell) =>
                  setPair([colors[cell.row]!, colors[cell.column]!])
                }
                direction={direction}
                messages={m}
              />
              <div className="grid gap-3 rounded-md border border-border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-medium">{m.preview}</h3>
                  <p className="text-sm font-medium">
                    <bdi className="tabular-nums">
                      {formatRatio(result.ratio)}:1
                    </bdi>
                    {" · "}
                    {result.ratio >= minimum ? m.pass : m.fail}
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex flex-wrap items-center gap-2">
                    {m.textColor} <Swatch color={result.foreground} />
                  </span>
                  <span className="flex flex-wrap items-center gap-2">
                    {m.backgroundColor} <Swatch color={result.background} />
                  </span>
                </div>
                <div
                  className={`rounded-md border px-4 py-4 ${largeText ? "text-2xl" : "text-base"}`}
                  style={{
                    color: result.foreground,
                    backgroundColor: result.background,
                  }}
                >
                  {m.sampleText}
                </div>
              </div>
            </>
          ) : (
            <p
              id={overLimit ? `${paletteId}-error` : undefined}
              className="rounded-md border border-dashed p-5 text-sm text-muted-foreground"
            >
              {overLimit ? m.tooManyColors : m.addTwoColors}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
