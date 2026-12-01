import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronDown, FileCheck } from "@workspace/ui/icons"

import { generateRecord, POLICIES, type Settings } from "./core/record"
import type english from "./messages/en.json"

export type Messages = typeof english

const DEFAULTS: Settings = {
  domain: "",
  policy: "none",
  reports: "",
  subdomains: "",
  dkim: "r",
  spf: "r",
}

export default function Client({ messages }: { messages: Messages }) {
  const id = useId()
  const [settings, setSettings] = useState(DEFAULTS)
  const result = generateRecord(settings)
  const { domainError, reportsError } = result

  function update<Key extends keyof Settings>(key: Key, value: Settings[Key]) {
    setSettings((current) => ({ ...current, [key]: value }))
  }

  const policies = POLICIES.map((value) => ({
    value,
    label: `${messages[value]} (${value})`,
  }))
  const alignments = [
    { value: "r", label: messages.relaxed },
    { value: "s", label: messages.strict },
  ]
  const fields = [
    { label: messages.name, copy: messages.copyName, value: result.name },
    { label: messages.value, copy: messages.copyValue, value: result.value },
  ]

  return (
    <div className="grid min-w-0 items-start gap-5 lg:grid-cols-2">
      <Card>
        <CardContent className="grid min-w-0 gap-4">
          <h2 className="text-sm font-semibold">{messages.settings}</h2>
          <div className="grid gap-1.5">
            <label htmlFor={`${id}-domain`} className="text-sm font-medium">
              {messages.domain}
            </label>
            <Input
              id={`${id}-domain`}
              dir="ltr"
              placeholder="example.com"
              inputMode="url"
              autoCapitalize="none"
              spellCheck={false}
              value={settings.domain}
              aria-invalid={domainError}
              aria-describedby={domainError ? `${id}-domain-error` : undefined}
              onChange={(event) => update("domain", event.target.value)}
            />
            {domainError && (
              <p id={`${id}-domain-error`} className="text-sm text-destructive">
                {messages.domainError}
              </p>
            )}
          </div>
          <div className="grid gap-1.5">
            <SelectField
              id={`${id}-policy`}
              label={messages.policy}
              value={settings.policy}
              options={policies}
              describedBy={`${id}-policy-help`}
              onChange={(value) =>
                update("policy", value as Settings["policy"])
              }
            />
            <p
              id={`${id}-policy-help`}
              className="text-sm text-muted-foreground"
            >
              {messages[`${settings.policy}Help`]}
            </p>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor={`${id}-reports`} className="text-sm font-medium">
              {messages.reports}
            </label>
            <Input
              id={`${id}-reports`}
              dir="ltr"
              placeholder="reports@example.com"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              value={settings.reports}
              aria-invalid={reportsError}
              aria-describedby={`${id}-reports-help`}
              onChange={(event) => update("reports", event.target.value)}
            />
            <p
              id={`${id}-reports-help`}
              className={
                reportsError
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {reportsError ? messages.reportsError : messages.reportsHelp}
            </p>
          </div>
          <details className="group border-t pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-sm text-sm font-medium focus-visible:outline-ring">
              <ChevronDown
                aria-hidden="true"
                className="size-4 group-open:rotate-180"
              />
              {messages.advanced}
            </summary>
            <div className="mt-4 grid gap-4">
              <SelectField
                id={`${id}-subdomains`}
                label={messages.subdomains}
                value={settings.subdomains}
                options={[{ value: "", label: messages.inherit }, ...policies]}
                onChange={(value) =>
                  update("subdomains", value as Settings["subdomains"])
                }
              />
              <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                <SelectField
                  id={`${id}-dkim`}
                  label={messages.dkim}
                  value={settings.dkim}
                  options={alignments}
                  onChange={(value) =>
                    update("dkim", value as Settings["dkim"])
                  }
                />
                <SelectField
                  id={`${id}-spf`}
                  label={messages.spf}
                  value={settings.spf}
                  options={alignments}
                  onChange={(value) => update("spf", value as Settings["spf"])}
                />
              </div>
            </div>
          </details>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="grid min-w-0 gap-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <FileCheck
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.result}
          </h2>
          <div className="grid min-w-0 gap-4">
            {fields.map((field) => (
              <div key={field.copy} className="grid min-w-0 gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-medium">{field.label}</h3>
                  <ToolCopyButton
                    value={field.value}
                    copyLabel={field.copy}
                    copiedLabel={messages.copied}
                    failedLabel={messages.copyError}
                  />
                </div>
                <div className="rounded-md border bg-muted/40 px-3 py-2.5 text-sm">
                  <code
                    dir="ltr"
                    className="block font-mono [overflow-wrap:anywhere]"
                  >
                    {field.value || "—"}
                  </code>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {messages.relativeName}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  describedBy,
}: {
  id: string
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  describedBy?: string
}) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        aria-describedby={describedBy}
        className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base shadow-xs focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring md:text-sm"
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
