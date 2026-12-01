import { useId, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileJson2, Network } from "@workspace/ui/icons"

import { Reference } from "./components/reference"
import { readSchema, type SchemaIndex } from "./core/schema"
import { sample } from "./sample"
import type { Messages } from "./messages"

type Loaded = { schema: SchemaIndex; sourceName?: string }
type InputError = {
  code: "fileError" | "invalidSDL" | "invalidJSON"
  detail?: string
}

export default function GraphqlSchemaExplorer({
  messages,
}: {
  messages: Messages
}) {
  const sourceId = useId()
  const hintId = useId()
  const errorId = useId()
  const importer = useTextFileImport()
  const focusSource = useRef(false)
  const [source, setSource] = useState("")
  const [loaded, setLoaded] = useState<Loaded>()
  const [error, setError] = useState<InputError>()

  function open(value: string, sourceName?: string) {
    importer.cancel()
    setSource(value)
    const result = readSchema(value)
    if ("error" in result) {
      setError({ code: result.error, detail: result.detail })
      return
    }
    setError(undefined)
    setLoaded({ schema: result.schema, sourceName })
  }

  if (loaded) {
    return (
      <Reference
        {...loaded}
        messages={messages}
        onEdit={() => {
          focusSource.current = true
          setLoaded(undefined)
        }}
      />
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        open(source)
      }}
    >
      <ToolPanelCard>
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b">
          <CardTitle className="flex items-center gap-2">
            <Network
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.source}
          </CardTitle>
          <div className="flex flex-wrap gap-1">
            <ToolOpenTextFile
              accept=".graphql,.graphqls,.gql,.gqls,.json,.txt"
              label={messages.openFile}
              size="sm"
              onFile={(file) => {
                void importer.read(
                  file,
                  (value) => open(value, file.name),
                  () => setError({ code: "fileError" })
                )
              }}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => open(sample, messages.sample)}
            >
              <FileJson2 aria-hidden="true" data-icon="inline-start" />
              {messages.useSample}
            </Button>
          </div>
        </CardHeader>
        <ToolPanelCardContent>
          <Field data-invalid={Boolean(error) || undefined}>
            <FieldLabel htmlFor={sourceId} className="sr-only">
              {messages.source}
            </FieldLabel>
            <Textarea
              id={sourceId}
              ref={(element) => {
                if (element && focusSource.current) {
                  focusSource.current = false
                  element.focus()
                }
              }}
              value={source}
              placeholder="type Query { hello: String }"
              spellCheck={false}
              autoCapitalize="off"
              dir="ltr"
              aria-describedby={error ? `${hintId} ${errorId}` : hintId}
              aria-invalid={Boolean(error)}
              className="[field-sizing:fixed] h-52 resize-y font-mono"
              onChange={(event) => {
                importer.cancel()
                setSource(event.target.value)
                setError(undefined)
              }}
            />
            <FieldDescription id={hintId}>
              {messages.sourceHint}
            </FieldDescription>
            {error && (
              <FieldError id={errorId}>
                <p>{messages[error.code]}</p>
                {error.detail && (
                  <p dir="ltr" className="mt-1 font-mono text-xs wrap-anywhere">
                    {error.detail}
                  </p>
                )}
              </FieldError>
            )}
          </Field>
        </ToolPanelCardContent>
        <ToolPanelCardFooter className="border-t py-3">
          <Button type="submit" disabled={!source.trim()}>
            <Network aria-hidden="true" data-icon="inline-start" />
            {messages.explore}
          </Button>
        </ToolPanelCardFooter>
      </ToolPanelCard>
    </form>
  )
}
