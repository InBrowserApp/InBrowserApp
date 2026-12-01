import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { ArrowLeftRight, Minus, Plus } from "@workspace/ui/icons"

import type { comparePermissions, PermissionRule } from "./core/compare"
import type { ComparisonMessages } from "./messages"

type Diff = ReturnType<typeof comparePermissions>
type RuleProps = {
  messages: ComparisonMessages
  number: (value: number) => string
}

function describeRules(
  rules: PermissionRule[],
  { messages, number }: RuleProps,
  includeDefault = false
) {
  const descriptions = rules.map(({ minApi, attributes }) => {
    const values = attributes.map(({ name, value }) => `${name}=${value}`)
    if (minApi !== null)
      values.unshift(messages.minApi.replace("{api}", number(minApi)))
    return values
  })
  if (!includeDefault && descriptions.length === 1 && !descriptions[0]!.length)
    return []
  return descriptions.map((parts) =>
    parts.length ? parts : [messages.noConditions]
  )
}

function Rules({
  rules,
  includeDefault,
  ...labels
}: RuleProps & { rules: PermissionRule[]; includeDefault?: boolean }) {
  const descriptions = describeRules(rules, labels, includeDefault)
  if (!descriptions.length) return null
  return (
    <ul className="grid min-w-0 gap-1 text-xs text-muted-foreground">
      {descriptions.map((parts) => (
        <li
          key={JSON.stringify(parts)}
          className="flex min-w-0 flex-wrap gap-x-2 gap-y-0.5 wrap-anywhere"
        >
          {parts.map((part) => (
            <bdi key={part}>{part}</bdi>
          ))}
        </li>
      ))}
    </ul>
  )
}

export function Results({
  diff,
  lang,
  messages,
}: Readonly<{ diff: Diff; lang: string; messages: ComparisonMessages }>) {
  const number = new Intl.NumberFormat(lang).format
  const labels = { number, messages }
  const groups = (
    [
      {
        kind: "added",
        entries: diff.added,
        Icon: Plus,
        tone: "text-emerald-700 dark:text-emerald-400",
      },
      {
        kind: "removed",
        entries: diff.removed,
        Icon: Minus,
        tone: "text-destructive",
      },
    ] as const
  )
    .filter(({ entries }) => entries.length > 0)
    .map((group) => ({
      ...group,
      heading: messages[group.kind].replace(
        "{count}",
        number(group.entries.length)
      ),
    }))
  const changedLabel = messages.changed.replace(
    "{count}",
    number(diff.changed.length)
  )
  const unchangedLabel = messages.unchanged.replace(
    "{count}",
    number(diff.unchanged)
  )
  const noChanges = !groups.length && !diff.changed.length
  const ruleLines = (
    rules: PermissionRule[],
    indent: string,
    includeDefault = false
  ) =>
    describeRules(rules, labels, includeDefault).map(
      (parts) => indent + parts.join(" · ")
    )
  const report = [
    ...groups.flatMap(({ heading, entries }) => [
      heading,
      ...entries.flatMap(({ name, rules }) => [
        `- ${name}`,
        ...ruleLines(rules, "  "),
      ]),
    ]),
    ...(diff.changed.length
      ? [
          changedLabel,
          ...diff.changed.flatMap(({ name, older, newer }) => [
            `- ${name}`,
            `  ${messages.oldApk}`,
            ...ruleLines(older, "    ", true),
            `  ${messages.newApk}`,
            ...ruleLines(newer, "    ", true),
          ]),
        ]
      : []),
    ...(noChanges ? [messages.noChanges] : []),
    unchangedLabel,
    ...(diff.hasReferences ? [messages.resourceReferences] : []),
  ].join("\n")

  return (
    <Card className="min-w-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2">
        <CardTitle>
          <h2>{messages.differences}</h2>
        </CardTitle>
        <ToolCopyButton
          key={report}
          value={report}
          copyLabel={messages.copy}
          copiedLabel={messages.copied}
          failedLabel={messages.copyFailed}
          className="min-h-11 sm:min-h-0"
        />
      </CardHeader>
      <CardContent className="grid min-w-0 gap-4">
        {noChanges && <p className="text-sm">{messages.noChanges}</p>}
        {groups.map(({ kind, entries, Icon, tone, heading }) => (
          <section className="grid min-w-0 gap-2" key={kind}>
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <Icon className={`size-4 shrink-0 ${tone}`} aria-hidden="true" />
              {heading}
            </h3>
            <ul className="divide-y rounded-lg border">
              {entries.map(({ name, rules }) => (
                <li className="grid min-w-0 gap-1 px-3 py-2" key={name}>
                  <p className="font-mono text-sm wrap-anywhere">
                    <bdi dir="ltr">{name}</bdi>
                  </p>
                  <Rules rules={rules} {...labels} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {diff.changed.length > 0 && (
          <section className="grid min-w-0 gap-2">
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <ArrowLeftRight className="size-4 shrink-0" aria-hidden="true" />
              {changedLabel}
            </h3>
            <ul className="divide-y rounded-lg border">
              {diff.changed.map(({ name, older, newer }) => (
                <li className="grid min-w-0 gap-2 px-3 py-2" key={name}>
                  <p className="font-mono text-sm wrap-anywhere">
                    <bdi dir="ltr">{name}</bdi>
                  </p>
                  <dl className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="min-w-0 rounded-md bg-muted/50 px-2.5 py-2">
                      <dt className="mb-1 text-xs font-medium">
                        {messages.oldApk}
                      </dt>
                      <dd>
                        <Rules rules={older} includeDefault {...labels} />
                      </dd>
                    </div>
                    <div className="min-w-0 rounded-md bg-muted/50 px-2.5 py-2">
                      <dt className="mb-1 text-xs font-medium">
                        {messages.newApk}
                      </dt>
                      <dd>
                        <Rules rules={newer} includeDefault {...labels} />
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="text-sm text-muted-foreground">{unchangedLabel}</p>
        {diff.hasReferences && (
          <p className="text-sm text-muted-foreground">
            {messages.resourceReferences}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
