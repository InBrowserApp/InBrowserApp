import { useEffect, useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@workspace/ui/components/ui/input-group"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eye, EyeOff, Upload } from "@workspace/ui/icons"

import type { Credential, Mode } from "./core/operation"
import type { AgeMessages } from "./messages"

export function CredentialFields({
  credential,
  mode,
  messages,
  onChange,
}: Readonly<{
  credential: Credential
  mode: Mode
  messages: AgeMessages
  onChange: (next: Credential) => void
}>) {
  const id = useId()
  const keyPicker = useRef<HTMLInputElement>(null)
  const field = useRef<HTMLInputElement | HTMLTextAreaElement>(null)
  const restoreFocus = useRef(false)
  const [visible, setVisible] = useState(false)
  const isPassphrase = credential.kind === "passphrase"
  const label = isPassphrase
    ? messages.passphrase
    : mode === "encrypt"
      ? messages.recipientKeys
      : messages.secretKey
  const revealLabel = visible ? messages.hide : messages.show
  const ToggleIcon = visible ? EyeOff : Eye

  useEffect(() => {
    if (restoreFocus.current && typeof credential.value === "string") {
      restoreFocus.current = false
      field.current?.focus()
    }
  }, [credential.value])

  return (
    <Field className="min-w-0">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <FieldLabel
          htmlFor={typeof credential.value === "string" ? id : undefined}
        >
          {label}
        </FieldLabel>
        {!isPassphrase && (
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11 sm:min-h-0"
              onClick={() => keyPicker.current?.click()}
            >
              <Upload data-icon="inline-start" />
              {messages.chooseKeyFile}
            </Button>
            <input
              type="file"
              hidden
              ref={keyPicker}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                event.currentTarget.value = ""
                if (file) {
                  setVisible(false)
                  onChange({ kind: "keys", value: file })
                }
              }}
            />
          </>
        )}
      </div>
      {typeof credential.value !== "string" ? (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border p-2">
          <p className="min-w-0 flex-1 basis-28 px-1 text-sm wrap-anywhere">
            <bdi>{credential.value.name}</bdi>
          </p>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="min-h-11 sm:min-h-0"
            onClick={() => {
              restoreFocus.current = true
              onChange({ kind: "keys", value: "" })
            }}
          >
            {messages.removeKeyFile}
          </Button>
        </div>
      ) : !isPassphrase && mode === "encrypt" ? (
        <>
          <Textarea
            id={id}
            ref={(element) => {
              field.current = element
            }}
            aria-describedby={`${id}-help`}
            dir="ltr"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            placeholder="age1…"
            className="field-sizing-fixed h-20 max-h-36 min-w-0 resize-y font-mono"
            value={credential.value}
            onChange={(event) =>
              onChange({ kind: "keys", value: event.currentTarget.value })
            }
          />
          <FieldDescription id={`${id}-help`}>
            {messages.recipientHelp}
          </FieldDescription>
        </>
      ) : (
        <InputGroup className="h-11 sm:h-9">
          <InputGroupInput
            id={id}
            ref={(element) => {
              field.current = element
            }}
            type={visible ? "text" : "password"}
            dir={isPassphrase ? "auto" : "ltr"}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            placeholder={isPassphrase ? undefined : "AGE-SECRET-KEY-1…"}
            value={credential.value}
            className="min-w-0"
            onChange={(event) =>
              onChange({
                kind: credential.kind,
                value: event.currentTarget.value,
              })
            }
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label={revealLabel}
              title={revealLabel}
              size="icon-sm"
              className="size-10 sm:size-8"
              onClick={() => setVisible((current) => !current)}
            >
              <ToggleIcon aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      )}
    </Field>
  )
}
