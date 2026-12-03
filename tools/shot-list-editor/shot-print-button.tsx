import { PrintReportButton } from "@workspace/ui/components/tool/print-report-button"

import type English from "./messages/en.json"
import { textFields, type Shot } from "./shot-list"

export function ShotPrintButton({
  title,
  rows,
  disabled,
  messages,
}: {
  title: string
  rows: readonly { shot: Shot }[]
  disabled: boolean
  messages: Omit<typeof English, "article">
}) {
  return (
    <PrintReportButton
      label={messages.printReport}
      disabled={disabled || rows.length === 0}
    >
      <h1 className="mb-3 text-xl font-semibold">{title}</h1>
      <table className="w-full table-fixed border-collapse text-sm">
        <thead>
          <tr>
            {textFields.map((field) => (
              <th
                key={field}
                scope="col"
                className={
                  field === "description"
                    ? "w-1/2 border px-2 py-1 text-start"
                    : "border px-2 py-1 text-start wrap-anywhere"
                }
              >
                {messages[field]}
              </th>
            ))}
            <th
              scope="col"
              className="border px-2 py-1 text-start wrap-anywhere"
            >
              {messages.captured}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ shot }) => (
            <tr key={shot.id} className="break-inside-avoid align-top">
              {textFields.map((field) => (
                <td
                  key={field}
                  className="border px-2 py-1 wrap-anywhere whitespace-pre-wrap"
                  dir="auto"
                >
                  {shot[field]}
                </td>
              ))}
              <td className="border px-2 py-1 text-center">
                <span className="inline-grid size-4 place-items-center border border-current leading-none">
                  {shot.captured ? "✓" : ""}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PrintReportButton>
  )
}
