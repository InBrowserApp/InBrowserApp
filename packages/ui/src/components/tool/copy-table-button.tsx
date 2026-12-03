import { ToolCopyButton } from "./tool-copy-button"

function tableText(rows: readonly (readonly string[])[]) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          // Keep spreadsheet expressions and identifiers such as 00123 literal.
          const literal = /^[=+@-]|^0\d/u.test(value.trimStart())
            ? "'" + value
            : value
          return /[\t\r\n"]/u.test(literal)
            ? '"' + literal.replaceAll('"', '""') + '"'
            : literal
        })
        .join("\t")
    )
    .join("\r\n")
}

export function CopyTableButton({
  rows,
  messages,
  disabled,
}: {
  rows: () => readonly (readonly string[])[]
  messages: { copyData: string; dataCopied: string; dataCopyFailed: string }
  disabled?: boolean
}) {
  return (
    <ToolCopyButton
      value={() => tableText(rows())}
      copyLabel={messages.copyData}
      copiedLabel={messages.dataCopied}
      failedLabel={messages.dataCopyFailed}
      disabled={disabled}
    />
  )
}
