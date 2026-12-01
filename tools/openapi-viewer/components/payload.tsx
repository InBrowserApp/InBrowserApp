import { dump, JSON_SCHEMA } from "js-yaml"
import type { ReactNode } from "react"

import { ChevronDown } from "@workspace/ui/icons"

import {
  dereference,
  localPointer,
  object,
  resolvePointer,
  text,
  type ApiDocument,
  type Data,
} from "../core/document"
import { schemaReferences } from "../core/schema"
import type { Messages } from "../messages"

export type Context = {
  document: ApiDocument
  messages: Messages
  onSchema: (key: string) => void
}

export function Prose({ value }: { value: unknown }) {
  const content = text(value)
  return content ? (
    <p
      dir="auto"
      className="text-sm wrap-anywhere whitespace-pre-wrap text-muted-foreground"
    >
      {content}
    </p>
  ) : null
}

function CodeBlock({ value }: { value: unknown }) {
  return (
    <pre
      dir="ltr"
      className="max-h-72 overflow-auto rounded-md bg-muted p-3 text-start text-xs leading-5"
    >
      <code>{dump(value, { schema: JSON_SCHEMA }).trimEnd()}</code>
    </pre>
  )
}

export function Details({
  title,
  children,
}: {
  title: ReactNode
  children?: ReactNode
}) {
  if (!children) {
    return (
      <div className="rounded-md border bg-card px-3 py-2 text-sm font-medium wrap-anywhere">
        {title}
      </div>
    )
  }
  return (
    <details className="rounded-md border bg-card">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-3 rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden [&:is(details[open]>*)_svg]:rotate-180">
        <span className="min-w-0 wrap-anywhere">{title}</span>
        <ChevronDown
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
        />
      </summary>
      <div className="space-y-3 border-t p-3">{children}</div>
    </details>
  )
}

export function Unresolved({
  reference,
  messages,
}: {
  reference: string
  messages: Messages
}) {
  return (
    <div className="space-y-1">
      <code dir="ltr" className="text-xs wrap-anywhere">
        {reference}
      </code>
      <p className="text-xs text-muted-foreground">
        {messages.unresolvedReference}
      </p>
    </div>
  )
}

export function SchemaValue({
  value,
  context,
}: {
  value: unknown
  context: Context
}) {
  const { document, messages, onSchema } = context
  const references = schemaReferences(value)
  const links = new Map(document.schemas.map((entry) => [entry.key, entry]))
  const direct = text(object(value).$ref)
  const directLink = links.get(localPointer(direct) ?? "")
  const directTarget =
    direct && !directLink ? resolvePointer(document.root, direct) : undefined
  const hasSiblings = Object.keys(object(value)).length > 1
  return (
    <div className="space-y-2">
      {references.map((reference) => {
        const schema = links.get(localPointer(reference) ?? "")
        if (!schema) {
          return resolvePointer(document.root, reference) === undefined ? (
            <Unresolved
              key={reference}
              reference={reference}
              messages={messages}
            />
          ) : null
        }
        return (
          <button
            key={reference}
            type="button"
            dir="ltr"
            className="me-1.5 inline-flex min-h-8 items-center rounded-md border px-2.5 font-mono text-xs wrap-anywhere hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            onClick={() => onSchema(schema.key)}
          >
            {schema.name}
          </button>
        )
      })}
      {(!directLink || hasSiblings) && (
        <CodeBlock
          value={
            !hasSiblings && directTarget !== undefined ? directTarget : value
          }
        />
      )}
    </div>
  )
}

export function Examples({
  media,
  context,
}: {
  media: Data
  context: Context
}) {
  const { messages, document } = context
  const examples = Object.entries(object(media.examples))

  return (
    <>
      {Object.hasOwn(media, "example") && (
        <Details title={messages.example}>
          <CodeBlock value={media.example} />
        </Details>
      )}
      {examples.length > 0 && (
        <Details title={messages.examples}>
          {examples.map(([name, value]) => {
            const example = object(dereference(document.root, value))
            return (
              <div className="space-y-2" key={name}>
                <p dir="auto" className="text-sm font-medium wrap-anywhere">
                  {text(example.summary) || name}
                </p>
                <Prose value={example.description} />
                {example.$ref ? (
                  <Unresolved
                    reference={text(example.$ref)}
                    messages={messages}
                  />
                ) : (
                  <CodeBlock
                    value={
                      Object.hasOwn(example, "value") ? example.value : example
                    }
                  />
                )}
              </div>
            )
          })}
        </Details>
      )}
    </>
  )
}

export function MediaContent({
  value,
  context,
}: {
  value: unknown
  context: Context
}) {
  return Object.entries(object(value)).map(([name, mediaValue]) => {
    const media = object(mediaValue)
    return (
      <div key={name} className="space-y-2">
        <p
          dir="ltr"
          className="font-mono text-xs wrap-anywhere text-muted-foreground"
        >
          {name}
        </p>
        {Object.hasOwn(media, "schema") && (
          <SchemaValue value={media.schema} context={context} />
        )}
        <Examples media={media} context={context} />
      </div>
    )
  })
}
