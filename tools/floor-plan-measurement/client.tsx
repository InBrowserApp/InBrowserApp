import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useEffect, useId, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileImage } from "@workspace/ui/icons"
import { FloorMeasurement, emptySheet } from "./measurement"
import { openPlan } from "./plan-source"
import type { SheetState } from "./measurement"
import type { PlanSource } from "./plan-source"
import type English from "./messages/en.json"

type LocaleProps = { messages: typeof English; lang: string }
type Input = { id: number; file?: File }
type PageImage = { url: string; width: number; height: number }
type PageSelection = {
  request: { page: number }
  image?: PageImage | null
}

function Loading({ label }: { label: string }) {
  return (
    <p role="status" className="flex items-center gap-2 text-sm">
      <Spinner aria-hidden="true" />
      {label}
    </p>
  )
}

function Failure({ label }: { label: string }) {
  return (
    <Alert variant="destructive">
      <AlertDescription>{label}</AlertDescription>
    </Alert>
  )
}

function PlanSheets({
  plan,
  sample,
  messages: m,
  lang,
}: LocaleProps & { plan: PlanSource; sample: boolean }) {
  const [selection, select] = useState<PageSelection>({
    request: { page: 1 },
  })
  const [sheets, setSheets] = useState<Record<number, SheetState>>({})
  const { request, image } = selection
  const { page } = request
  const sheetId = useId()
  const number = new Intl.NumberFormat(lang)

  useEffect(() => {
    const controller = new AbortController()
    let url: string | undefined
    void plan
      .renderPage(request.page, controller.signal)
      .catch(() => null)
      .then((rendered) => {
        if (controller.signal.aborted) return
        let image: PageImage | null = null
        if (rendered) {
          const { blob, width, height } = rendered
          url = URL.createObjectURL(blob)
          image = { url, width, height }
        }
        select((current) =>
          current.request === request ? { request, image } : current
        )
      })
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [plan, request])

  return (
    <ExpandableWorkspace label={m.preview} messages={m} active={Boolean(image)}>
      <>
        {plan.pageCount > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor={sheetId} className="text-sm font-medium">
              {m.sheet}
            </label>
            <select
              id={sheetId}
              value={page}
              onChange={(event) =>
                select({ request: { page: Number(event.currentTarget.value) } })
              }
              className="h-11 rounded-lg border bg-background px-3 text-sm"
            >
              {Array.from({ length: plan.pageCount }, (_, index) => (
                <option key={index + 1} value={index + 1}>
                  {number.format(index + 1)}
                </option>
              ))}
            </select>
          </div>
        )}
        {image === undefined ? (
          <Loading label={m.rendering} />
        ) : image ? (
          <FloorMeasurement
            key={page}
            image={image}
            sample={sample}
            messages={m}
            lang={lang}
            sheet={sheets[page] ?? emptySheet}
            updateSheet={(update) =>
              setSheets((previous) => ({
                ...previous,
                [page]: update(previous[page] ?? emptySheet),
              }))
            }
          />
        ) : (
          <Failure label={m.pageFailed} />
        )}
      </>
    </ExpandableWorkspace>
  )
}

function PlanSession({ file, messages, lang }: LocaleProps & { file?: File }) {
  const [plan, setPlan] = useState<PlanSource | null>()
  useEffect(() => {
    const controller = new AbortController()
    void openPlan(file, controller.signal)
      .catch(() => null)
      .then((source) => {
        if (!controller.signal.aborted) setPlan(source)
      })
    return () => controller.abort()
  }, [file])
  if (plan === undefined) return <Loading label={messages.reading} />
  if (plan === null) return <Failure label={messages.failed} />
  return (
    <PlanSheets plan={plan} sample={!file} messages={messages} lang={lang} />
  )
}

export default function Client({ messages, lang }: LocaleProps) {
  const [input, setInput] = useState<Input>()
  function open(file?: File) {
    setInput((previous) => ({ id: (previous?.id ?? 0) + 1, file }))
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={input ? (input.file?.name ?? messages.sampleFilename) : ""}
        accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
        formats="PDF · PNG · JPEG · WebP"
        icon={FileImage}
        labels={messages}
        example={{ label: messages.example, onClick: () => open() }}
        onFile={open}
      />
      {input && (
        <PlanSession
          key={input.id}
          file={input.file}
          messages={messages}
          lang={lang}
        />
      )}
    </div>
  )
}
