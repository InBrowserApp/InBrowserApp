import { useId, type ReactNode } from "react"

import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText, Braces } from "@workspace/ui/icons"

export type Source = {
  text: string
  filename: string
  readError: boolean
}

export function SourceCard({
  kind,
  source,
  label,
  placeholder,
  openLabel,
  readError,
  onText,
  onFile,
  action,
  children,
}: {
  kind: "xml" | "xsd"
  source: Source
  label: string
  placeholder: string
  openLabel: string
  readError: string
  onText: (text: string) => void
  onFile: (file: File) => void
  action?: ReactNode
  children?: ReactNode
}) {
  const id = useId()
  const Icon = kind === "xml" ? FileText : Braces

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          <h2>
            <label htmlFor={id}>{label}</label>
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToolOpenTextFile
            accept={kind === "xml" ? ".xml,.txt" : ".xsd,.xml,.txt"}
            label={openLabel}
            size="sm"
            onFile={onFile}
          />
          {action}
          {source.filename && (
            <bdi className="min-w-0 text-sm wrap-anywhere text-muted-foreground">
              {source.filename}
            </bdi>
          )}
        </div>
        <Textarea
          id={id}
          value={source.text}
          onChange={(event) => onText(event.currentTarget.value)}
          placeholder={placeholder}
          dir="ltr"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          className="h-44 resize-y font-mono leading-6 placeholder:text-start lg:h-64 rtl:placeholder:text-right"
        />
        {source.readError && (
          <p role="alert" className="text-sm text-destructive">
            {readError}
          </p>
        )}
        {children}
      </CardContent>
    </Card>
  )
}
