import { useDeferredValue, useId, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText, FlaskConical } from "@workspace/ui/icons"
import { checkCoverage } from "./core/coverage"
import type { Messages } from "./messages"
import { Results } from "./results"
import { useFont } from "./use-font"

const sample = "Proof — café · 漢字 · ひらがな · カタカナ · € © ✓"

export default function FontGlyphChecker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [text, setText] = useState("")
  const deferred = useDeferredValue(text)
  const { font, loading, invalid, open } = useFont()
  const textBox = useRef<HTMLTextAreaElement>(null)
  const coverage = useMemo(
    () =>
      font && deferred ? checkCoverage(deferred, font.hasCharacter) : undefined,
    [font, deferred]
  )

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid items-start gap-4 md:grid-cols-[2fr_3fr]">
        <fieldset className="min-w-0" aria-busy={loading}>
          <legend className="mb-2 text-sm font-semibold">{m.font}</legend>
          <FileDropPicker
            name={font?.name ?? ""}
            compactName
            accept=".ttf,.otf,.woff,.woff2"
            formats="TTF, OTF, WOFF, WOFF2"
            icon={FileText}
            labels={{
              chooseFile: m.choose,
              changeFile: m.replace,
              dropHint: m.drop,
            }}
            onFile={open}
          />
          {loading && (
            <p role="status" className="mt-2 text-sm text-muted-foreground">
              {m.reading}
            </p>
          )}
          {invalid && (
            <p role="alert" className="mt-2 text-sm text-destructive">
              {m.invalid}
            </p>
          )}
        </fieldset>
        <div className="flex min-w-0 flex-col gap-2">
          <FieldLabel htmlFor={id} className="font-semibold">
            {m.text}
          </FieldLabel>
          <Textarea
            ref={textBox}
            id={id}
            dir="auto"
            className="field-sizing-fixed min-h-48 resize-y"
            placeholder={m.paste}
            value={text}
            spellCheck={false}
            onChange={(event) => setText(event.currentTarget.value)}
          />
          {!text && (
            <Button
              type="button"
              variant="outline"
              className="min-h-10 self-start"
              onClick={() => {
                setText(sample)
                textBox.current?.focus()
              }}
            >
              <FlaskConical data-icon="inline-start" aria-hidden="true" />
              {m.sample}
            </Button>
          )}
        </div>
      </div>
      {coverage && !loading && (
        <Results
          coverage={coverage}
          busy={text !== deferred}
          messages={m}
          lang={lang}
        />
      )}
    </div>
  )
}
