import { Spinner } from "@workspace/ui/components/ui/spinner"
import type { Attribute, Messages, Sample } from "./types"

export const tableHead =
  "sticky top-0 z-10 border-b bg-muted px-3 py-2 text-start font-medium whitespace-nowrap"
export const cell = "px-3 py-2 align-top"

export function Attributes({
  attributes,
  messages: m,
}: {
  attributes: Attribute[]
  messages: Messages
}) {
  if (!attributes.length)
    return <p className="p-4 text-sm text-muted-foreground">{m.noAttributes}</p>
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          {[m.name, m.type, m.value].map((label) => (
            <th key={label} className={tableHead} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {attributes.map((attribute) => (
          <tr key={attribute.name} className="border-b hover:bg-muted/40">
            <th
              scope="row"
              className={`${cell} max-w-44 text-start font-mono font-normal wrap-anywhere`}
            >
              <bdi>{attribute.name}</bdi>
            </th>
            <td className={`${cell} font-mono whitespace-nowrap`} dir="ltr">
              {attribute.type}
            </td>
            <td
              className={`${cell} max-w-96 font-mono text-xs wrap-anywhere whitespace-pre-wrap`}
              dir="auto"
            >
              {attribute.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function SampleValues({
  sample,
  number,
  messages: m,
}: {
  sample: Sample | null | undefined
  number: Intl.NumberFormat
  messages: Messages
}) {
  return (
    <section className="min-w-0 border-b px-3 py-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-medium">{m.storedValues}</h2>
        {!!sample?.values.length && (
          <p className="text-xs text-muted-foreground">
            {m.sampleCount
              .replace("{sample}", number.format(sample.values.length))
              .replace("{total}", number.format(sample.total))}
          </p>
        )}
      </div>
      {sample === undefined ? (
        <div role="status" className="py-2">
          <Spinner aria-label={m.loading} />
        </div>
      ) : sample === null ? (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {m.sampleError}
        </p>
      ) : sample.values.length ? (
        <p
          dir="ltr"
          className="mt-2 rounded-md bg-muted/40 px-2.5 py-2 font-mono text-xs wrap-anywhere"
        >
          {sample.values.join(", ")}
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">{m.noValues}</p>
      )}
    </section>
  )
}
