import type { Messages } from "./client"
import type { Data } from "./core/tree"

export function Values({
  data,
  m,
  format,
  share,
}: {
  data: Data
  m: Messages
  format: (value: number) => string
  share: (value: number) => string
}) {
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 lg:col-span-2">
      <h2 className="font-medium">{m.table}</h2>
      <div
        className="max-h-96 overflow-auto"
        role="region"
        aria-label={m.table}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through long lists.
        tabIndex={0}
      >
        <table
          aria-label={m.table}
          className="w-full text-sm tabular-nums [&_td]:px-1 [&_td]:py-2 [&_td]:whitespace-nowrap sm:[&_td]:px-2 [&_th]:px-1 [&_th]:py-2 [&_th]:font-medium sm:[&_th]:px-2"
        >
          <thead className="sticky top-0 bg-muted [overflow-wrap:normal]">
            <tr>
              <th className="w-[40%] min-w-20 text-start" scope="col">
                {m.item}
              </th>
              <th className="text-end" scope="col">
                {m.value}
              </th>
              <th className="text-end" scope="col">
                {m.share}
              </th>
            </tr>
          </thead>
          {data.groups.map((group) => (
            <tbody className="divide-y" key={group.name}>
              {data.grouped && (
                <tr className="bg-muted/60 font-medium">
                  <th scope="rowgroup" className="text-start">
                    {m.group} · <bdi>{group.name}</bdi>
                  </th>
                  <td className="text-end">
                    <bdi dir="ltr">{format(group.value)}</bdi>
                  </td>
                  <td className="text-end">
                    <bdi dir="ltr">{share(group.value)}</bdi>
                  </td>
                </tr>
              )}
              {group.items.map((item) => (
                <tr key={item.name}>
                  <th scope="row" className="text-start">
                    <bdi>{item.name}</bdi>
                  </th>
                  <td className="text-end">
                    <bdi dir="ltr">{format(item.value)}</bdi>
                  </td>
                  <td className="text-end">
                    <bdi dir="ltr">{share(item.value)}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  )
}
