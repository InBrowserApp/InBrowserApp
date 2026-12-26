import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ArrowLeftRight } from "@workspace/ui/icons"
import type { calculate } from "./core/estimate"
import type { Messages } from "./client"

const metrics = [
  "order",
  "cost",
  "rows",
  "run",
  "edge",
  "total",
  "minimum",
  "pieces",
  "base",
  "spares",
] as const

export function Comparison({
  plans,
  m,
  ready,
}: {
  plans: NonNullable<ReturnType<typeof calculate>["plans"]>
  m: Messages
  ready: boolean
}) {
  const headings = [m.along, m.across]
  const rows = metrics
    .filter((key) => plans[0][key] !== undefined)
    .map((key) => ({ key, cells: plans.map((plan) => [plan[key]].flat()) }))
  const copy = [
    [m.comparison, ...headings],
    ...rows.map(({ key, cells }) => [
      m[key],
      ...cells.map((cell) => cell.join(" / ")),
    ]),
  ]
    .map((row) => row.join("\t"))
    .join("\n")
  return (
    <>
      <table className="w-full table-fixed text-sm tabular-nums max-[450px]:block max-[450px]:[&_tr]:grid max-[450px]:[&_tr]:grid-cols-2 max-[450px]:[&>*]:block">
        <caption className="pb-4 text-start text-base font-medium">
          {m.comparison}
        </caption>
        <thead>
          <tr>
            <td className="w-[36%] max-[450px]:hidden"></td>
            {plans.map((plan, i) => (
              <th
                key={i}
                scope="col"
                className="px-1 pb-3 align-top font-medium"
              >
                {plan.strips ? (
                  <svg
                    viewBox="0 0 100 72"
                    aria-hidden="true"
                    className="mx-auto mb-2 w-24 max-w-full stroke-card stroke-[0.45]"
                  >
                    {plan.strips.map(({ offset, width, outer }, j) => (
                      <rect
                        key={j}
                        x={i ? offset * 100 : 0}
                        y={i ? 0 : offset * 72}
                        width={i ? width * 100 : 100}
                        height={i ? 72 : width * 72}
                        className={
                          outer
                            ? "fill-amber-700 dark:fill-amber-400"
                            : "fill-slate-500 dark:fill-slate-400"
                        }
                      />
                    ))}
                  </svg>
                ) : (
                  <ArrowLeftRight
                    aria-hidden="true"
                    className={i ? "mx-auto mb-2 rotate-90" : "mx-auto mb-2"}
                  />
                )}
                {headings[i]}
                {plan.joints && (
                  <span className="mt-1 block text-xs text-amber-800 dark:text-amber-300">
                    {m.joints}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody aria-live="polite">
          {rows.map(({ key, cells }) => (
            <tr
              className="border-t first:bg-muted/70 max-[450px]:pb-1.5"
              key={key}
            >
              <th
                scope="row"
                className="px-1 py-2.5 text-start font-medium max-[450px]:col-span-2 max-[450px]:py-1 max-[450px]:text-center"
              >
                {m[key]}
              </th>
              {cells.map((cell, i) => (
                <td
                  className={
                    key === "order"
                      ? "px-1 text-center text-xl font-semibold"
                      : "px-1 text-center"
                  }
                  key={i}
                >
                  {cell.map((line, j) => (
                    <bdi
                      dir="ltr"
                      className="block not-first:text-muted-foreground"
                      key={j}
                    >
                      {line}
                    </bdi>
                  ))}
                </td>
              ))}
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
