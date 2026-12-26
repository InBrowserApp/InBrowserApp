import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  nutrients,
  units,
  type Measure,
  type calculate,
  type Input,
} from "./core/amounts"
import type { Messages } from "./client"

function Amounts({ values }: { values: string[] }) {
  return (
    <span className="grid gap-0.5 tabular-nums">
      {values.map((line, i) => (
        <bdi
          dir="ltr"
          key={i}
          className="text-balance not-first:text-sm not-first:text-muted-foreground"
        >
          {line}
        </bdi>
      ))}
    </span>
  )
}
export function Results({
  result,
  m,
  input,
  ready,
}: {
  result: NonNullable<ReturnType<typeof calculate>["result"]>
  m: Messages
  input: Input
  ready: boolean
}) {
  const { purchase } = result
  const preferred = (values: string[]) =>
    input.target.us ? [...values].reverse() : values
  const rows = result.rows.map(({ nutrient, total, rate }) => ({
    nutrient,
    total: preferred(total),
    rate: preferred(rate),
  }))
  const summary: [string, string[]][] = [
    [m.apply, preferred(result.apply)],
    [m.rate, preferred(result.rate)],
  ]
  if (purchase)
    summary.push([m.bags, [purchase.bags]], [m.left, preferred(purchase.left)])
  const source = (key: Measure) => [
    m[key],
    input[key].text.trim() + " " + units[key][input[key].us ? 1 : 0],
  ]
  const copy = [
    source("area"),
    [
      m.grade,
      nutrients.map((n) => n + " " + input.grade[n].trim() + "%").join(" / "),
    ],
    [m.basis, input.basis],
    source("target"),
    ...(purchase ? [source("bag")] : []),
    ...summary.map(([label, values]) => [label, ...values]),
    [m.nutrient, m.total, m.perArea],
    ...rows.map((row) => [
      row.nutrient,
      row.total.join(" / "),
      row.rate.join(" / "),
    ]),
  ]
    .map((line) => line.join("\t"))
    .join("\n")
  return (
    <>
      <dl className="grid gap-3 text-sm" aria-live="polite">
        {summary.map(([label, values], i) => (
          <div
            key={label}
            className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 first:font-semibold"
          >
            <dt>{label}</dt>
            <dd
              className={i === 0 ? "text-end text-2xl" : "text-end font-medium"}
            >
              <Amounts values={values} />
            </dd>
          </div>
        ))}
      </dl>
      <table className="w-full table-fixed text-sm max-[450px]:block max-[450px]:[&_tr]:grid max-[450px]:[&_tr]:grid-cols-2 max-[450px]:[&>*]:block">
        <caption className="pb-3 text-start text-base font-medium">
          {m.supplied}
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="w-[20%] pb-2 text-start font-medium max-[450px]:hidden"
            >
              {m.nutrient}
            </th>
            <th scope="col" className="pb-2 text-center font-medium">
              {m.total}
            </th>
            <th scope="col" className="pb-2 text-center font-medium">
              {m.perArea}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.nutrient}
              className={
                row.nutrient === input.basis
                  ? "border-t bg-muted/70"
                  : "border-t"
              }
            >
              <th
                scope="row"
                className="px-1 py-2.5 text-start font-medium max-[450px]:col-span-2 max-[450px]:pb-0 max-[450px]:text-center"
              >
                <bdi dir="ltr">{row.nutrient}</bdi>
              </th>
              <td className="p-2 text-center">
                <Amounts values={row.total} />
              </td>
              <td className="p-2 text-center">
                <Amounts values={row.rate} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-muted-foreground">{m.note}</p>
      <ToolCopyButton
        value={copy}
        key={copy}
        disabled={!ready}
        size="default"
        variant="default"
        className="h-auto min-h-10 max-w-full whitespace-normal"
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.failed}
      />
    </>
  )
}
