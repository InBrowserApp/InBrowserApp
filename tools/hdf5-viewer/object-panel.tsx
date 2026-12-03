/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Scrollable dataset and attribute tables need keyboard access. */
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { DataSlice } from "./data-slice"
import type { Messages, ObjectInfo } from "./types"
import type { Reader } from "./reader"

const header =
  "sticky top-0 z-10 border-b bg-muted px-3 py-2 text-start font-medium whitespace-nowrap"
const grid = "min-h-0 flex-1 overflow-auto overscroll-contain"

function Attributes({
  info,
  messages: m,
}: {
  info: ObjectInfo
  messages: Messages
}) {
  if (!info.attributes.length) {
    return <p className="p-4 text-sm text-muted-foreground">{m.noAttributes}</p>
  }
  return (
    <div className={grid} role="region" tabIndex={0} aria-label={m.attributes}>
      <table className="w-full text-sm">
        <thead>
          <tr>
            {[m.attribute, m.type, m.value].map((label) => (
              <th scope="col" key={label} className={header}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {info.attributes.map((attribute) => (
            <tr key={attribute.name} className="border-b hover:bg-muted/40">
              <th
                scope="row"
                className="px-3 py-2 text-start align-top font-mono font-normal whitespace-nowrap"
              >
                <bdi>{attribute.name}</bdi>
              </th>
              <td className="px-3 py-2 align-top font-mono whitespace-nowrap">
                <bdi>{attribute.type}</bdi>
              </td>
              <td
                dir="auto"
                className="max-w-80 px-3 py-2 align-top font-mono text-xs wrap-anywhere whitespace-pre-wrap"
              >
                {attribute.value ?? m.attributeUnavailable}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ObjectPanel({
  info,
  reader,
  lang,
  messages: m,
}: {
  info: ObjectInfo
  reader: Reader
  lang: string
  messages: Messages
}) {
  const { entry, shape } = info
  const number = new Intl.NumberFormat(lang)
  const shapeText = shape?.length
    ? shape.map((size) => number.format(size)).join(" × ")
    : m.scalar

  return (
    <>
      <div className="shrink-0 border-b px-3 py-2">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
          <bdi className="min-w-0 font-mono font-medium wrap-anywhere">
            {entry.path === "/" ? m.root : entry.path}
          </bdi>
          <span className="text-xs text-muted-foreground">{m[entry.kind]}</span>
        </p>
        {(info.type || info.target || shape) && (
          <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {info.type && (
              <div className="flex items-baseline gap-1.5">
                <dt className="text-muted-foreground">{m.type}</dt>
                <dd dir="auto" className="font-mono">
                  {info.type}
                </dd>
              </div>
            )}
            {shape && (
              <div className="flex items-baseline gap-1.5">
                <dt className="text-muted-foreground">{m.shape}</dt>
                <dd className="font-mono">
                  <bdi>{shapeText}</bdi>
                </dd>
              </div>
            )}
            {info.target && (
              <div className="flex min-w-0 items-baseline gap-1.5">
                <dt className="shrink-0 text-muted-foreground">{m.target}</dt>
                <dd dir="auto" className="font-mono wrap-anywhere">
                  {info.target}
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
      {entry.kind === "dataset" ? (
        <Tabs
          defaultValue="data"
          dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
          className="min-h-0 flex-1 gap-0"
        >
          <div className="shrink-0 border-b px-3 py-2">
            <TabsList>
              <TabsTrigger value="data">{m.data}</TabsTrigger>
              <TabsTrigger value="attributes">{m.attributes}</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent
            value="data"
            className="flex min-h-0 flex-1 flex-col data-[state=inactive]:hidden"
            forceMount
          >
            {shape && !shape.includes(0) ? (
              <DataSlice
                path={entry.path}
                shape={shape}
                reader={reader}
                messages={m}
                lang={lang}
              />
            ) : (
              <p className="p-4 text-sm text-muted-foreground">{m.empty}</p>
            )}
          </TabsContent>
          <TabsContent
            value="attributes"
            className="flex min-h-0 flex-1 flex-col"
          >
            <Attributes info={info} messages={m} />
          </TabsContent>
        </Tabs>
      ) : entry.kind !== "link" ? (
        <>
          <h2 className="shrink-0 border-b px-3 py-2 text-sm font-medium">
            {m.attributes}
          </h2>
          <Attributes info={info} messages={m} />
        </>
      ) : null}
    </>
  )
}
