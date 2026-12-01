import { Method } from "./method"
import {
  Details,
  Examples,
  MediaContent,
  Prose,
  SchemaValue,
  Unresolved,
  type Context,
} from "./payload"
import {
  dereference,
  object,
  parametersFor,
  text,
  type Operation,
  type Schema,
} from "../core/document"

function Parameters({
  operation,
  context,
}: {
  operation: Operation
  context: Context
}) {
  const { document, messages } = context
  const parameters = parametersFor(document.root, operation)
  if (!parameters.length) return null

  return (
    <section className="space-y-2">
      <h4 className="text-sm font-semibold">{messages.parameters}</h4>
      <div className="divide-y rounded-md border">
        {parameters.map((parameter, index) => (
          <div key={index} className="space-y-2 p-3">
            {parameter.$ref ? (
              <Unresolved
                reference={text(parameter.$ref)}
                messages={messages}
              />
            ) : (
              <>
                <div className="flex flex-wrap items-baseline gap-2">
                  <code dir="ltr" className="text-sm font-medium wrap-anywhere">
                    {text(parameter.name)}
                  </code>
                  <code dir="ltr" className="text-xs text-muted-foreground">
                    {text(parameter.in)}
                  </code>
                  {text(object(parameter.schema).type) && (
                    <code dir="ltr" className="text-xs text-muted-foreground">
                      {text(object(parameter.schema).type)}
                    </code>
                  )}
                  {parameter.required === true && (
                    <span className="text-xs text-muted-foreground">
                      {messages.required}
                    </span>
                  )}
                </div>
                <Prose value={parameter.description} />
                {Object.hasOwn(parameter, "schema") && (
                  <Details title={messages.schema}>
                    <SchemaValue value={parameter.schema} context={context} />
                  </Details>
                )}
                <MediaContent value={parameter.content} context={context} />
                <Examples media={parameter} context={context} />
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export function OperationDetails({
  operation,
  ...context
}: Context & { operation: Operation }) {
  const { document, messages } = context
  const { data, path, method } = operation
  const requestBody = object(dereference(document.root, data.requestBody))
  const responses = Object.entries(object(data.responses)).filter(
    ([status]) => !status.startsWith("x-")
  )

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h3
          dir="ltr"
          className="flex min-w-0 items-baseline gap-2 font-mono text-base font-semibold"
        >
          <Method method={method} />
          <span className="min-w-0 wrap-anywhere">{path}</span>
        </h3>
        {operation.name && (
          <p dir="auto" className="text-sm font-medium wrap-anywhere">
            {operation.name}
          </p>
        )}
        <Prose value={data.description} />
        {data.deprecated === true && (
          <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
            {messages.deprecated}
          </p>
        )}
      </header>
      <Parameters operation={operation} context={context} />
      {data.requestBody != null && (
        <section className="space-y-2">
          <h4 className="flex flex-wrap items-baseline gap-2 text-sm font-semibold">
            {messages.requestBody}
            {requestBody.required === true && (
              <span className="text-xs font-normal text-muted-foreground">
                {messages.required}
              </span>
            )}
          </h4>
          <div className="space-y-3 rounded-md border p-3">
            {requestBody.$ref ? (
              <Unresolved
                reference={text(requestBody.$ref)}
                messages={messages}
              />
            ) : (
              <>
                <Prose value={requestBody.description} />
                <MediaContent value={requestBody.content} context={context} />
              </>
            )}
          </div>
        </section>
      )}
      {responses.length > 0 && (
        <section className="space-y-2">
          <h4 className="text-sm font-semibold">{messages.responses}</h4>
          {responses.map(([status, value]) => {
            const response = object(dereference(document.root, value))
            const headers = Object.entries(object(response.headers))
            const reference = text(response.$ref)
            const hasDetails =
              reference ||
              headers.length > 0 ||
              Object.keys(object(response.content)).length > 0
            return (
              <Details
                key={status}
                title={
                  <>
                    <code
                      dir="ltr"
                      className="me-2 rounded bg-muted px-1.5 py-0.5 text-xs"
                    >
                      {status}
                    </code>
                    <bdi>{text(response.description)}</bdi>
                  </>
                }
              >
                {hasDetails ? (
                  <>
                    {reference && (
                      <Unresolved reference={reference} messages={messages} />
                    )}
                    <MediaContent value={response.content} context={context} />
                    {headers.length > 0 && (
                      <div className="space-y-2">
                        <h5 className="text-xs font-semibold">
                          {messages.headers}
                        </h5>
                        {headers.map(([name, raw]) => {
                          const header = object(dereference(document.root, raw))
                          return (
                            <Details
                              title={<code dir="ltr">{name}</code>}
                              key={name}
                            >
                              {header.$ref ? (
                                <Unresolved
                                  reference={text(header.$ref)}
                                  messages={messages}
                                />
                              ) : (
                                <>
                                  <Prose value={header.description} />
                                  {Object.hasOwn(header, "schema") && (
                                    <SchemaValue
                                      value={header.schema}
                                      context={context}
                                    />
                                  )}
                                  <MediaContent
                                    value={header.content}
                                    context={context}
                                  />
                                  <Examples media={header} context={context} />
                                </>
                              )}
                            </Details>
                          )
                        })}
                      </div>
                    )}
                  </>
                ) : null}
              </Details>
            )
          })}
        </section>
      )}
    </div>
  )
}

export function SchemaDetails({
  schema,
  ...context
}: Context & { schema: Schema }) {
  return (
    <div className="space-y-3">
      <h3 dir="ltr" className="font-mono text-base font-semibold wrap-anywhere">
        {schema.name}
      </h3>
      <Prose value={object(schema.value).description} />
      <SchemaValue value={schema.value} context={context} />
    </div>
  )
}
