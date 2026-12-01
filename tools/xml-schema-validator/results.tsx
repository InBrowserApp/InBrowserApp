import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Check, FileCheck, TriangleAlert } from "@workspace/ui/icons"

import type { ValidationResult } from "./core/validate"
import type Messages from "./messages/en.json"

export type ValidationState =
  | ValidationResult
  | { kind: "validating" }
  | { kind: "failed" }

export function Results({
  validation,
  messages: m,
  lang,
}: {
  validation: ValidationState | null
  messages: typeof Messages
  lang: string
}) {
  const issues = validation && "issues" in validation ? validation.issues : []
  const failed = validation?.kind === "failed" || issues.length > 0
  const format = new Intl.NumberFormat(lang)

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileCheck className="size-4 shrink-0" aria-hidden="true" />
          <h2>{m.results}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3">
        <p
          role="status"
          className={
            failed
              ? "flex items-start gap-2 text-sm text-destructive"
              : "flex items-start gap-2 text-sm text-muted-foreground"
          }
        >
          {validation?.kind === "valid" && (
            <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          )}
          {failed && (
            <TriangleAlert
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
          )}
          {validation ? m[validation.kind] : m.empty}
        </p>
        {issues.length > 0 && (
          <ul className="grid gap-2">
            {issues.map((issue, index) => {
              const location = issue.line
                ? (issue.column ? m.position : m.line)
                    .replace("{line}", format.format(issue.line))
                    .replace("{column}", format.format(issue.column ?? 0))
                : ""
              return (
                <li
                  key={index}
                  className="grid min-w-0 gap-1 rounded-lg border border-border bg-muted/40 p-3"
                >
                  {(issue.file || location || issue.path) && (
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      {issue.file && (
                        <bdi className="wrap-anywhere">{issue.file}</bdi>
                      )}
                      {location && <span>{location}</span>}
                      {issue.path && (
                        <code dir="ltr" className="wrap-anywhere">
                          {issue.path}
                        </code>
                      )}
                    </div>
                  )}
                  <p dir="auto" className="text-sm wrap-anywhere">
                    {issue.message}
                  </p>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
