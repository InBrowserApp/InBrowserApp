/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Scrollable metadata and variable lists need keyboard access. */
import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import type { Info, Messages, Request, Response, Sample } from "./types"

import { Attributes, SampleValues, cell, tableHead } from "./details"

export default function Viewer({
  file,
  lang,
  messages: m,
  loading,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  loading: ReactNode
  onReady: (file: File | null) => void
}) {
  const worker = useRef<Worker | null>(null)
  const [result, setResult] = useState<Info | "invalid" | "unsupported">()
  const [selected, setSelected] = useState(0)
  const requested = useRef(new Set<number>())
  const [samples, setSamples] = useState<
    Record<number, Sample | null | undefined>
  >({})

  useEffect(() => {
    let reader: Worker | undefined
    function fail(reason: "invalid" | "unsupported") {
      reader?.terminate()
      worker.current = null
      setResult(reason)
      onReady(null)
    }
    try {
      reader = new Worker(new URL("./reader.worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = reader
      reader.onmessage = ({ data }: MessageEvent<Response>) => {
        if (worker.current !== reader) return
        if (data.type === "error") fail(data.reason)
        else if (data.type === "open") {
          setResult(data.info)
          onReady(file)
        } else {
          setSamples((current) => ({ ...current, [data.index]: data.sample }))
        }
      }
      reader.onerror = () => {
        if (worker.current === reader) fail("invalid")
      }
      reader.postMessage({ type: "open", file } satisfies Request)
    } catch {
      fail("invalid")
    }
    return () => {
      worker.current = null
      reader?.terminate()
    }
  }, [file, onReady])

  useEffect(() => {
    if (
      typeof result === "object" &&
      result.variables[selected] &&
      !requested.current.has(selected) &&
      worker.current
    ) {
      requested.current.add(selected)
      worker.current.postMessage({
        type: "sample",
        index: selected,
      } satisfies Request)
    }
  }, [result, selected])

  if (!result) return loading
  if (typeof result === "string") {
    return (
      <Alert variant="destructive">
        <AlertDescription>{m[result]}</AlertDescription>
      </Alert>
    )
  }

  const number = new Intl.NumberFormat(lang)
  const variable = result.variables[selected]
  const axes = variable?.dimensions ?? []
  const shape = axes.length
    ? `${axes.map(({ name }) => name).join(" × ")} (${axes.map(({ length }) => number.format(length)).join(" × ")})`
    : m.scalar
  return (
    <Tabs
      defaultValue="variables"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="min-h-0 flex-1 gap-0"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-3 py-2">
        <TabsList className="max-w-full flex-wrap justify-start group-data-[orientation=horizontal]/tabs:h-auto">
          <TabsTrigger value="variables" className="h-auto min-h-7">
            {m.variables}
          </TabsTrigger>
          <TabsTrigger value="dimensions" className="h-auto min-h-7">
            {m.dimensions}
          </TabsTrigger>
          <TabsTrigger value="global-attributes" className="h-auto min-h-7">
            {m.globalAttributes}
          </TabsTrigger>
        </TabsList>
        <bdi className="text-sm font-medium text-muted-foreground">
          {result.format}
        </bdi>
      </div>
      <TabsContent
        value="variables"
        className="flex min-h-0 flex-1 flex-col gap-0 md:flex-row"
      >
        {variable ? (
          <>
            <div className="shrink-0 border-b px-3 py-2 md:hidden">
              <select
                aria-label={m.variables}
                className="h-8 w-full rounded-md border bg-background px-2 text-sm"
                value={selected}
                onChange={(event) =>
                  setSelected(Number(event.currentTarget.value))
                }
              >
                {result.variables.map((item, index) => (
                  <option key={index} value={index}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <ul
              aria-label={m.variables}
              tabIndex={0}
              className="hidden min-h-0 shrink-0 overflow-auto border-e bg-muted/20 p-1.5 md:block md:w-44 lg:w-52"
            >
              {result.variables.map((item, index) => (
                <li key={index} className="min-w-0">
                  <button
                    type="button"
                    title={item.name}
                    aria-current={selected === index ? "true" : undefined}
                    className="block w-full min-w-0 truncate rounded-md px-2.5 py-1.5 text-start text-sm hover:bg-muted focus-visible:outline-ring aria-current:bg-accent"
                    onClick={() => setSelected(index)}
                  >
                    <bdi>{item.name}</bdi>
                  </button>
                </li>
              ))}
            </ul>
            <div
              role="region"
              aria-label={variable.name}
              tabIndex={0}
              className="min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain"
            >
              <div className="border-b px-3 py-3">
                <h2 className="text-sm font-medium wrap-anywhere">
                  <bdi>{variable.name}</bdi>
                </h2>
                <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <div className="flex gap-1.5">
                    <dt className="text-muted-foreground">{m.type}</dt>
                    <dd className="font-mono">
                      <bdi>{variable.type}</bdi>
                    </dd>
                  </div>
                  <div className="flex min-w-0 gap-1.5">
                    <dt className="shrink-0 text-muted-foreground">
                      {m.shape}
                    </dt>
                    <dd className="font-mono wrap-anywhere">
                      <bdi>{shape}</bdi>
                    </dd>
                  </div>
                </dl>
              </div>
              <SampleValues
                sample={samples[selected]}
                number={number}
                messages={m}
              />
              <h2 className="border-b px-3 py-2 text-sm font-medium">
                {m.attributes}
              </h2>
              <Attributes attributes={variable.attributes} messages={m} />
            </div>
          </>
        ) : (
          <p className="p-4 text-sm text-muted-foreground">{m.noVariables}</p>
        )}
      </TabsContent>
      <TabsContent
        value="dimensions"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-auto overscroll-contain"
      >
        {result.dimensions.length ? (
          <table className="w-full text-sm">
            <thead>
              <tr>
                {[m.name, m.length, m.dimensionKind].map((label) => (
                  <th key={label} className={tableHead} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.dimensions.map((dimension, index) => (
                <tr key={index} className="border-b hover:bg-muted/40">
                  <th
                    scope="row"
                    className={`${cell} text-start font-mono font-normal`}
                  >
                    <bdi>{dimension.name}</bdi>
                  </th>
                  <td className={`${cell} tabular-nums`}>
                    {number.format(dimension.length)}
                  </td>
                  <td className={cell}>
                    {dimension.unlimited ? m.unlimited : m.fixed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-4 text-sm text-muted-foreground">{m.noDimensions}</p>
        )}
      </TabsContent>
      <TabsContent
        value="global-attributes"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-auto overscroll-contain"
      >
        <Attributes attributes={result.attributes} messages={m} />
      </TabsContent>
    </Tabs>
  )
}
