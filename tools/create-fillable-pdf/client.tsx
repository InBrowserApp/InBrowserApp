import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FormInput, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { FieldProperties } from "./controls"
import { FieldPalette } from "./palette"
import { availableName, fieldProblem, radioOptions, widgetBox } from "./fields"
import { useFormSource } from "./use-form-source"
import { FormPreview } from "./preview"
import type {
  DraftField,
  FieldKind,
  Messages,
  Point,
  Selection,
  Widget,
} from "./types"

type Placing = { kind: FieldKind; radioGroup?: number }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [page, setPage] = useState(1)
  const { source, preview, opening, openError, open, current } =
    useFormSource(page)
  const [fields, setFields] = useState<DraftField[]>([])
  const [selected, setSelected] = useState<Selection | null>(null)
  const [placing, setPlacing] = useState<Placing>()
  const [save, setSave] = useState<"saving" | "saved" | "error">()
  const nextId = useRef(1)
  const job = useRef<AbortSignal | null>(null)
  const field = fields.find((item) => item.id === selected?.field)
  const widget = field?.widgets.find((item) => item.id === selected?.widget)
  const format = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const problem = fields
    .map((draft) => fieldProblem(draft, fields, source?.existing ?? []))
    .find(Boolean)
  const saving = save === "saving"

  function resetDraft() {
    nextId.current = 1
    setPage(1)
    setFields([])
    setSelected(null)
    setPlacing(undefined)
    setSave(undefined)
  }

  function goPage(number: number) {
    setPage(number)
    setSelected(null)
  }

  function select(selection: Selection) {
    setSelected(selection)
    setPlacing(undefined)
  }

  function place(point: Point) {
    if (!source || !preview || !placing) return
    const { kind, radioGroup } = placing
    const id = nextId.current++
    const choice = (index: number) =>
      m.defaultChoice.replace("{number}", format(index))
    const group = fields.find((item) => item.id === radioGroup)
    let number = (group?.widgets.length ?? 0) + 1
    while (
      group?.widgets.some((option) => option.value.trim() === choice(number))
    )
      number++
    const widget: Widget = {
      id,
      page,
      box: widgetBox(kind, point, preview.view),
      value: choice(number),
    }
    if (group) {
      setFields((drafts) =>
        drafts.map((draft) =>
          draft.id === group.id
            ? { ...draft, widgets: [...draft.widgets, widget] }
            : draft
        )
      )
      select({ field: group.id, widget: id })
      return
    }
    const name = availableName(kind, id, [
      ...source.existing,
      ...fields.map((field) => field.name.trim()),
    ])
    const widgets =
      kind === "radio"
        ? radioOptions(widget, nextId.current++, choice(2))
        : [widget]
    setFields((drafts) => [
      ...drafts,
      {
        id,
        kind,
        name,
        label: "",
        required: false,
        multiline: false,
        choices: `${choice(1)}\n${choice(2)}`,
        widgets,
      },
    ])
    select({ field: id, widget: id })
  }

  function editField(changes: Partial<DraftField>) {
    setFields((drafts) =>
      drafts.map((draft) =>
        draft.id === selected?.field ? { ...draft, ...changes } : draft
      )
    )
  }

  function editWidget(selection: Selection, changes: Partial<Widget>) {
    setFields((drafts) =>
      drafts.map((draft) =>
        draft.id === selection.field
          ? {
              ...draft,
              widgets: draft.widgets.map((item) =>
                item.id === selection.widget ? { ...item, ...changes } : item
              ),
            }
          : draft
      )
    )
  }

  function removeOption() {
    if (!field || !widget || field.widgets.length <= 2) return
    const options = field.widgets.filter((item) => item.id !== widget.id)
    editField({ widgets: options })
    const first = options[0]!
    setPage(first.page)
    select({ field: field.id, widget: first.id })
  }

  async function download() {
    const signal = current.current?.signal
    if (
      !source ||
      !fields.length ||
      problem ||
      !signal ||
      signal.aborted ||
      job.current === signal
    )
      return
    job.current = signal
    setSave("saving")
    try {
      const { buildForm } = await import("./pdf")
      const blob = await buildForm(source.file, source.pdf, fields, signal)
      signal.throwIfAborted()
      downloadBlob(
        blob,
        `${source.file.name.replace(/\.pdf$/i, "")}-fillable.pdf`
      )
      setSave("saved")
    } catch {
      if (!signal.aborted) setSave("error")
    } finally {
      if (job.current === signal) job.current = null
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept="application/pdf,.pdf"
        formats="PDF"
        icon={FormInput}
        onFile={(file) => void open(file, resetDraft)}
        labels={{
          chooseFile: m.choosePdf,
          changeFile: m.changePdf,
          dropHint: m.dropPdf,
        }}
      />
      <p
        role={opening ? "status" : undefined}
        className="text-sm text-muted-foreground"
      >
        {opening ? m.opening : m.privacy}
      </p>
      {openError && (
        <Alert variant="destructive">
          <AlertDescription>{m.openError}</AlertDescription>
        </Alert>
      )}
      {source && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              disabled={!fields.length || Boolean(problem) || saving}
              onClick={() => void download()}
              className="min-h-11 whitespace-normal"
            >
              {saving ? (
                <LoaderCircle className="animate-spin" aria-hidden="true" />
              ) : (
                <Download aria-hidden="true" />
              )}
              {m.download}
            </Button>
            {problem && (
              <p role="status" className="text-sm text-destructive">
                {m[problem]}
              </p>
            )}
            {(save === "saving" || save === "saved") && (
              <p role="status" className="text-sm text-muted-foreground">
                {save === "saving" ? m.saving : m.saved}
              </p>
            )}
          </div>
          {save === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.saveError}</AlertDescription>
            </Alert>
          )}
          <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)] lg:grid-rows-[auto_1fr]">
            <div className="min-w-0 lg:col-start-2 lg:row-start-1">
              <FieldPalette
                active={placing?.kind}
                disabled={saving}
                select={(kind) =>
                  setPlacing((current) =>
                    current?.kind === kind && !current.radioGroup
                      ? undefined
                      : { kind }
                  )
                }
                messages={m}
              />
            </div>
            <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <FormPreview
                preview={preview}
                page={page}
                total={source.pdf.numPages}
                fields={fields}
                selected={selected}
                placing={placing?.kind}
                disabled={saving}
                format={format}
                onPage={goPage}
                onSelect={select}
                onPlace={place}
                onMove={(selection, box) => editWidget(selection, { box })}
                messages={m}
              />
            </div>
            {fields.length > 0 && (
              <div className="min-w-0 lg:col-start-2 lg:row-start-2">
                <FieldProperties
                  fields={fields}
                  field={field}
                  widget={widget}
                  disabled={saving}
                  problem={
                    field && fieldProblem(field, fields, source.existing)
                  }
                  format={format}
                  select={(selection, number) => {
                    setPage(number)
                    select(selection)
                  }}
                  editField={editField}
                  editWidget={(changes) => {
                    if (selected) editWidget(selected, changes)
                  }}
                  addRadio={() => {
                    if (field)
                      setPlacing({ kind: "radio", radioGroup: field.id })
                  }}
                  removeRadio={removeOption}
                  remove={() => {
                    setFields((drafts) =>
                      drafts.filter((draft) => draft.id !== selected?.field)
                    )
                    setSelected(null)
                    setPlacing(undefined)
                  }}
                  messages={m}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
