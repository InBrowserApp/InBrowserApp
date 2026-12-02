import type { FailedRule } from "@typfolio/verapdf-wasm"
import type { Ref } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  BadgeCheck,
  ChevronDown,
  Download,
  TriangleAlert,
  X,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cn } from "@workspace/ui/lib/utils"
import {
  engineVersion,
  maxChecksPerRule,
  profileLabel,
  type Report,
} from "./engine/protocol"
import type { Messages } from "./types"

function format(template: string, values: Record<string, string>) {
  return template.replace(
    /\{(\w+)\}/g,
    (placeholder: string, key: string) => values[key] ?? placeholder
  )
}

function isoText(value: string) {
  return `\u2066${value}\u2069`
}

const detailsSummary =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden"

function DetailsArrow() {
  return (
    <ChevronDown
      className="size-4 shrink-0 text-muted-foreground group-open:rotate-180"
      aria-hidden="true"
    />
  )
}

function Rule({
  rule,
  number,
  messages: m,
}: {
  rule: FailedRule
  number: (value: number) => string
  messages: Messages
}) {
  return (
    <li className="min-w-0 rounded-lg border p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <p className="wrap-anywhere">
          {format(m.ruleReference, {
            specification: isoText(rule.specification),
            clause: isoText(rule.clause),
            test: number(rule.test),
          })}
        </p>
        <p>
          {m.checkCount}{" "}
          <span className="font-medium text-foreground tabular-nums">
            {number(rule.failedChecks)}
          </span>
        </p>
      </div>
      <p lang="en" dir="ltr" className="mt-1 text-start text-sm wrap-anywhere">
        {rule.message}
      </p>
      {rule.checks.length > 0 && (
        <details className="group mt-1">
          <summary className={detailsSummary}>
            {m.details}
            <DetailsArrow />
          </summary>
          {rule.checks.length < rule.failedChecks && (
            <p className="mb-2 text-xs text-muted-foreground">
              {format(m.examples, {
                shown: number(rule.checks.length),
                total: number(rule.failedChecks),
              })}
            </p>
          )}
          <ul
            lang="en"
            dir="ltr"
            className="grid gap-2 border-t pt-2 text-start"
          >
            {rule.checks.map((check, index) => (
              <li key={index} className="space-y-1 text-xs wrap-anywhere">
                {check.error && <p>{check.error}</p>}
                {check.context && (
                  <p className="font-mono text-muted-foreground">
                    {check.context}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  )
}

export function ValidationReport({
  filename,
  report,
  lang,
  messages: m,
  headingRef,
}: {
  filename: string
  report: Report
  lang: string
  messages: Messages
  headingRef?: Ref<HTMLHeadingElement>
}) {
  const errors = report.validation.failedRules
  const logs = report.validation.logs
  const number = new Intl.NumberFormat(lang).format
  const tested = profileLabel(report.validation.flavour)
  const declared = report.declared.map(profileLabel)
  const failedChecks = errors.reduce(
    (total, item) => total + item.failedChecks,
    0
  )
  const compliant = report.validation.compliant
  const warnings = compliant && logs.length > 0
  const iconStyle = !compliant
    ? "bg-red-500/10 text-red-700 dark:text-red-300"
    : warnings
      ? "bg-amber-500/10 text-amber-700 dark:text-amber-300"
      : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
  const Icon = !compliant ? X : warnings ? TriangleAlert : BadgeCheck
  const status = warnings
    ? m.warnings
    : format(compliant ? m.compliant : m.noncompliant, {
        profile: isoText(tested),
      })

  function download() {
    const json = JSON.stringify(
      {
        engine: "veraPDF",
        engineVersion,
        filename,
        declaredProfiles: declared,
        validatedAgainst: tested,
        failedRuleCount: errors.length,
        failedCheckCount: failedChecks,
        maxChecksPerRule,
        ...report.validation,
      },
      null,
      2
    )
    downloadBlob(
      new Blob([json], { type: "application/json" }),
      `${filename.replace(/\.pdf$/i, "")}-pdfa-report.json`
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4 sm:grid sm:grid-cols-[minmax(0,1fr)_auto]">
        <div
          role="status"
          className="flex min-w-0 items-center gap-3 sm:col-start-1 sm:row-start-1"
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg",
              iconStyle
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="text-lg font-semibold wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {status}
            </h2>
            {warnings && (
              <p className="text-sm text-muted-foreground">{m.warningHint}</p>
            )}
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-3 text-sm sm:col-span-2 sm:row-start-2 sm:grid-cols-4">
          <div className="grid min-w-0 content-between gap-1">
            <dt className="text-xs text-muted-foreground">{m.declared}</dt>
            <dd className="font-medium wrap-anywhere">
              {declared.length ? <bdi>{declared.join(", ")}</bdi> : m.none}
            </dd>
          </div>
          <div className="grid min-w-0 content-between gap-1">
            <dt className="text-xs text-muted-foreground">{m.validated}</dt>
            <dd className="font-medium">
              <bdi>{tested}</bdi>
            </dd>
          </div>
          <div className="grid min-w-0 content-between gap-1">
            <dt className="text-xs text-muted-foreground">{m.ruleCount}</dt>
            <dd className="font-medium tabular-nums">
              {number(errors.length)}
            </dd>
          </div>
          <div className="grid min-w-0 content-between gap-1">
            <dt className="text-xs text-muted-foreground">{m.checkCount}</dt>
            <dd className="font-medium tabular-nums">{number(failedChecks)}</dd>
          </div>
        </dl>
        <Button
          type="button"
          onClick={download}
          className="min-h-11 w-fit max-w-full gap-2 whitespace-normal sm:col-start-2 sm:row-start-1 sm:min-h-8 sm:self-center"
        >
          <Download className="size-4 shrink-0" aria-hidden="true" />
          {m.report}
        </Button>
        {errors.length > 0 && (
          <ul
            aria-label={m.ruleCount}
            className="grid min-w-0 gap-2 sm:col-span-2"
          >
            {errors.map((rule) => (
              <Rule
                key={`${rule.specification}/${rule.clause}/${rule.test}`}
                rule={rule}
                number={number}
                messages={m}
              />
            ))}
          </ul>
        )}
        {logs.length > 0 && (
          <details className="group min-w-0 rounded-lg border px-3 sm:col-span-2">
            <summary className={detailsSummary}>
              {format(m.parserMessages, { count: number(logs.length) })}
              <DetailsArrow />
            </summary>
            <ul
              lang="en"
              dir="ltr"
              className="grid gap-2 border-t py-3 text-start text-xs wrap-anywhere"
            >
              {logs.map((entry) => (
                <li key={`${entry.level}/${entry.message}`}>
                  <span className="font-medium">
                    {entry.level}
                    {entry.occurrences > 1 && ` ×${number(entry.occurrences)}`}
                  </span>{" "}
                  {entry.message}
                </li>
              ))}
            </ul>
          </details>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
