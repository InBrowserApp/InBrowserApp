import { useId, type Dispatch, type SetStateAction } from "react"

import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"

import type { Rule } from "./core/rename"

export type RenameMessages = typeof import("./messages/en.json")
type Mode = Rule["mode"]

export const initialSettings = {
  mode: "replace" as Mode,
  find: "",
  replacement: "",
  prefix: "",
  suffix: "",
  numberPrefix: "file-",
  start: "1",
  keepExtensions: true,
}

export function modeRule(
  settings: typeof initialSettings,
  start: number | null
): Rule {
  switch (settings.mode) {
    case "replace":
      return {
        mode: "replace",
        find: settings.find,
        replacement: settings.replacement,
      }
    case "affix":
      return { mode: "affix", prefix: settings.prefix, suffix: settings.suffix }
    case "number":
      return start === null
        ? { mode: "replace", find: "", replacement: "" }
        : { mode: "number", prefix: settings.numberPrefix, start }
  }
}

type FormProps = Readonly<{
  lang: string
  messages: RenameMessages
  settings: typeof initialSettings
  setSettings: Dispatch<SetStateAction<typeof initialSettings>>
  invalidStart: boolean
  working: boolean
}>

export function RenameRuleForm({
  lang,
  messages,
  settings,
  setSettings,
  invalidStart,
  working,
}: FormProps) {
  const formId = useId()
  const rtl = lang === "ar" || lang === "he"
  function update<K extends keyof typeof initialSettings>(
    key: K,
    value: (typeof initialSettings)[K]
  ) {
    setSettings((current) => ({ ...current, [key]: value }))
  }

  const textFields = {
    replace: [
      ["find", messages.findText],
      ["replacement", messages.replaceText],
    ],
    affix: [
      ["prefix", messages.prefix],
      ["suffix", messages.suffix],
    ],
    number: [["numberPrefix", messages.numberPrefix]],
  } as const

  return (
    <Card>
      <CardContent className="grid min-w-0 gap-4">
        <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field>
            <FieldLabel htmlFor={`${formId}-mode`}>{messages.rule}</FieldLabel>
            <Select
              value={settings.mode}
              onValueChange={(value) => update("mode", value as Mode)}
              dir={rtl ? "rtl" : "ltr"}
              disabled={working}
            >
              <SelectTrigger
                id={`${formId}-mode`}
                className="min-h-11 w-full sm:min-h-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="replace">{messages.replace}</SelectItem>
                  <SelectItem value="affix">{messages.affix}</SelectItem>
                  <SelectItem value="number">{messages.number}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          {textFields[settings.mode].map(([key, label]) => (
            <Field key={key}>
              <FieldLabel htmlFor={`${formId}-${key}`}>{label}</FieldLabel>
              <Input
                id={`${formId}-${key}`}
                dir="auto"
                className="min-h-11 sm:min-h-0"
                autoCapitalize="off"
                spellCheck={false}
                value={settings[key]}
                disabled={working}
                onChange={(event) => update(key, event.currentTarget.value)}
              />
            </Field>
          ))}
          {settings.mode === "number" && (
            <Field data-invalid={invalidStart || undefined}>
              <FieldLabel htmlFor={`${formId}-start`}>
                {messages.startNumber}
              </FieldLabel>
              <Input
                id={`${formId}-start`}
                type="number"
                min={0}
                dir="ltr"
                className="min-h-11 sm:min-h-0"
                step={1}
                value={settings.start}
                disabled={working}
                aria-invalid={invalidStart || undefined}
                aria-describedby={
                  invalidStart ? `${formId}-invalid-start` : undefined
                }
                onChange={(event) => update("start", event.currentTarget.value)}
              />
              {invalidStart && (
                <FieldError id={`${formId}-invalid-start`}>
                  {messages.invalidStart}
                </FieldError>
              )}
            </Field>
          )}
        </div>
        <Field orientation="horizontal">
          <Checkbox
            id={`${formId}-extension`}
            checked={settings.keepExtensions}
            disabled={working}
            onCheckedChange={(checked) =>
              update("keepExtensions", checked === true)
            }
          />
          <FieldLabel htmlFor={`${formId}-extension`} className="min-h-8">
            {messages.keepExtensions}
          </FieldLabel>
        </Field>
      </CardContent>
    </Card>
  )
}
