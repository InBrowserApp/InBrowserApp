import { useId, useMemo, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  createCuttingLayout,
  encodeSvg,
  pathData,
  validateDimensions,
} from "./geometry"
import type { CuttingLayout } from "./geometry"
import type Messages from "./messages/en.json"

const outsideFields = ["width", "depth", "height"] as const
const materialFields = ["thickness", "kerf"] as const
const initial = {
  width: "120",
  depth: "80",
  height: "50",
  thickness: "3",
  kerf: "0",
}

function Preview({
  layout,
  messages,
}: {
  layout: CuttingLayout
  messages: typeof Messages
}) {
  return (
    <div className="grid min-h-36 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 [background-image:radial-gradient(#94a3b866_1px,transparent_1px)] [background-size:15px_15px] px-2 py-3 dark:border-slate-700 dark:bg-slate-900 dark:[background-image:radial-gradient(#94a3b84d_1px,transparent_1px)]">
      <svg
        role="img"
        aria-label={messages.preview}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        className="block max-h-[27rem] w-full"
      >
        {layout.panels.map(({ id, outline, x, y, width, height }) => (
          <g key={id}>
            <path
              d={pathData(outline)}
              className="fill-slate-100 stroke-slate-600 dark:fill-slate-800 dark:stroke-slate-300"
              strokeWidth="1.15"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={x + width / 2}
              y={y + height / 2}
              dominantBaseline="middle"
              textAnchor="middle"
              fontSize={Math.min(
                layout.width / 28,
                width / (messages[id].length * 0.65),
                height / 4
              )}
              className="fill-slate-700 font-medium dark:fill-slate-100"
            >
              {messages[id]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function Client({
  messages,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const kerfHelpId = useId()
  const [values, setValues] = useState(initial)
  const [pending, setPending] = useState(false)
  const [exportError, setExportError] = useState(false)
  const { dimensions, error, layout } = useMemo(() => {
    const dimensions = {
      width: values.width ? Number(values.width) : NaN,
      depth: values.depth ? Number(values.depth) : NaN,
      height: values.height ? Number(values.height) : NaN,
      thickness: values.thickness ? Number(values.thickness) : NaN,
      kerf: values.kerf ? Number(values.kerf) : NaN,
    }
    const error = validateDimensions(dimensions)
    return {
      dimensions,
      error,
      layout: error ? undefined : createCuttingLayout(dimensions),
    }
  }, [values])
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const formatSize = (...size: number[]) =>
    `${size.map((value) => number.format(value)).join(" × ")} mm`
  const t = dimensions.thickness

  function field(name: keyof typeof initial) {
    return (
      <label key={name} className="grid min-w-0 content-start gap-1.5 text-sm">
        <span className="wrap-anywhere">
          {messages[name]}
          {(name === "thickness" || name === "kerf") && (
            <>
              {" "}
              <bdi>(mm)</bdi>
            </>
          )}
        </span>
        <Input
          type="number"
          inputMode="decimal"
          min={name === "kerf" ? 0 : 0.01}
          step="any"
          dir="ltr"
          value={values[name]}
          aria-describedby={name === "kerf" ? kerfHelpId : undefined}
          onChange={(event) => {
            const value = event.currentTarget.value
            setValues((current) => ({ ...current, [name]: value }))
            setExportError(false)
          }}
        />
      </label>
    )
  }

  async function download(format: "svg" | "dxf") {
    if (!layout) return
    setPending(true)
    setExportError(false)
    try {
      const data =
        format === "svg"
          ? encodeSvg(layout)
          : (await import("./dxf")).encodeDxf(layout)
      downloadBlob(
        new Blob([data], {
          type: format === "svg" ? "image/svg+xml" : "application/dxf",
        }),
        `finger-joint-box-${dimensions.width}x${dimensions.depth}x${dimensions.height}mm.${format}`
      )
    } catch {
      setExportError(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(16rem,0.85fr)_minmax(0,1.55fr)]">
      <ToolPanelCard className="h-fit">
        <ToolPanelCardContent className="gap-4">
          <fieldset className="grid min-w-0 grid-cols-3 gap-2">
            <legend className="mb-1.5 text-sm font-semibold">
              {messages.settings}
            </legend>
            <p className="col-span-3 mb-0.5 text-xs text-muted-foreground">
              {messages.dimensionsHelp}
            </p>
            {outsideFields.map(field)}
          </fieldset>
          <div className="grid min-w-0 grid-cols-2 gap-2 border-t pt-3">
            {materialFields.map(field)}
            <p
              id={kerfHelpId}
              className="col-span-2 text-xs leading-relaxed text-muted-foreground"
            >
              {messages.kerfHelp}
            </p>
          </div>
          {error && (
            <p role="status" className="text-sm text-destructive">
              {messages[error]}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
      <ToolPanelCard className="min-w-0">
        <ToolPanelCardContent className="gap-3">
          <h2 className="text-sm font-semibold">{messages.preview}</h2>
          {layout ? (
            <>
              <Preview layout={layout} messages={messages} />
              <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">
                    {messages.inside}
                  </dt>
                  <dd className="mt-0.5 font-medium tabular-nums">
                    <bdi>
                      {formatSize(
                        dimensions.width - 2 * t,
                        dimensions.depth - 2 * t,
                        dimensions.height - t
                      )}
                    </bdi>
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">
                    {messages.size}
                  </dt>
                  <dd className="mt-0.5 font-medium tabular-nums">
                    <bdi>{formatSize(layout.width, layout.height)}</bdi>
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="grid min-h-36 place-items-center rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
              {messages.updatePreview}
            </p>
          )}
          <div className="grid gap-2 border-t pt-3 min-[360px]:grid-cols-2">
            <Button
              className="h-auto min-h-11 min-w-0 px-2 whitespace-normal"
              type="button"
              disabled={!layout || pending}
              onClick={() => void download("svg")}
            >
              <Download aria-hidden="true" className="shrink-0" />
              {messages.downloadSvg}
            </Button>
            <Button
              className="h-auto min-h-11 min-w-0 px-2 whitespace-normal"
              variant="outline"
              type="button"
              disabled={!layout || pending}
              onClick={() => void download("dxf")}
            >
              <Download aria-hidden="true" className="shrink-0" />
              {messages.downloadDxf}
            </Button>
          </div>
          {exportError && (
            <p role="alert" className="text-sm text-destructive">
              {messages.exportError}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
