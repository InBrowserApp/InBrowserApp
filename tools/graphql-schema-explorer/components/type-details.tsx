import type { Entry, Member } from "../core/schema"
import type { Messages } from "../messages"

type Context = {
  messages: Messages
  entries: ReadonlyMap<string, Entry>
  onType: (name: string) => void
}

function Description({ value }: { value: string | null | undefined }) {
  return value ? (
    <p
      dir="auto"
      className="text-sm wrap-anywhere whitespace-pre-wrap text-muted-foreground"
    >
      {value}
    </p>
  ) : null
}

function TypeLink({
  label,
  name,
  context,
}: {
  label: string
  name: string
  context: Context
}) {
  if (!context.entries.has(name)) {
    return (
      <code dir="ltr" className="wrap-anywhere">
        {label}
      </code>
    )
  }
  return (
    <button
      type="button"
      dir="ltr"
      className="text-start font-mono wrap-anywhere underline decoration-muted-foreground/60 underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-ring"
      onClick={() => context.onType(name)}
    >
      {label}
    </button>
  )
}

function Members({
  members,
  context,
}: {
  members: Member[]
  context: Context
}) {
  const { messages } = context
  return (
    <ul className="divide-y rounded-md border">
      {members.map((member) => (
        <li key={member.name} className="space-y-2 p-3">
          <div className="flex flex-wrap items-baseline gap-2">
            <span
              dir="ltr"
              className="inline-flex min-w-0 flex-wrap items-baseline gap-1.5 font-mono text-sm"
            >
              <code className="font-semibold wrap-anywhere">
                {member.name}
                {member.type ? ":" : ""}
              </code>
              {member.type && (
                <TypeLink
                  label={member.type.signature}
                  name={member.type.target}
                  context={context}
                />
              )}
              {member.defaultValue !== undefined && (
                <code className="wrap-anywhere whitespace-pre-wrap text-muted-foreground">
                  = {member.defaultValue}
                </code>
              )}
            </span>
            {member.deprecated != null && (
              <span className="rounded-sm bg-amber-500/15 px-1.5 py-0.5 text-xs font-medium text-amber-900 dark:text-amber-300">
                {messages.deprecated}
              </span>
            )}
          </div>
          <Description value={member.description} />
          <Description value={member.deprecated} />
          {member.args && member.args.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                {messages.arguments}
              </p>
              <Members members={member.args} context={context} />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export function TypeDetails({ entry, ...context }: Context & { entry: Entry }) {
  const { messages } = context
  const memberHeading =
    entry.kind === "enum"
      ? messages.values
      : entry.kind === "directive"
        ? messages.arguments
        : messages.fields

  return (
    <div className="space-y-4">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            dir="ltr"
            className="font-mono text-base font-semibold wrap-anywhere"
          >
            {entry.name}
          </h3>
          <span className="rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
            {messages[entry.kind]}
          </span>
          {entry.repeatable && (
            <span className="text-xs text-muted-foreground">
              {messages.repeatable}
            </span>
          )}
        </div>
        {entry.annotation && (
          <code
            dir="ltr"
            className="block text-xs wrap-anywhere text-muted-foreground"
          >
            {entry.annotation}
          </code>
        )}
        <Description value={entry.description} />
      </header>
      {[
        { label: messages.implements, names: entry.implements },
        { label: messages.possibleTypes, names: entry.possibleTypes },
      ].map(
        ({ label, names }) =>
          names &&
          names.length > 0 && (
            <div key={label} className="space-y-1.5">
              <h4 className="text-sm font-semibold">{label}</h4>
              <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {names.map((name) => (
                  <li key={name}>
                    <TypeLink label={name} name={name} context={context} />
                  </li>
                ))}
              </ul>
            </div>
          )
      )}
      {entry.locations && entry.locations.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-sm font-semibold">{messages.locations}</h4>
          <code
            dir="ltr"
            className="block text-xs wrap-anywhere text-muted-foreground"
          >
            {entry.locations.join(" | ")}
          </code>
        </div>
      )}
      {entry.members && entry.members.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">{memberHeading}</h4>
          <Members members={entry.members} context={context} />
        </div>
      )}
    </div>
  )
}
