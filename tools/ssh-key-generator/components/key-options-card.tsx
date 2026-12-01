import { useId } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { LoaderCircle, RefreshCcw } from "@workspace/ui/icons"

import { ALGORITHM_LABELS } from "../client/constants"
import type { KeyOptions, SshKeyGeneratorMessages } from "../client/types"
import {
  ECDSA_CURVES,
  RSA_KEY_SIZES,
  SSH_KEY_ALGORITHMS,
  isEcdsaCurve,
  isRsaKeySize,
  isSshKeyAlgorithm,
} from "../core/key-options"

type KeyOptionsCardProps = Readonly<{
  generating: boolean
  messages: SshKeyGeneratorMessages
  options: KeyOptions
  passphraseError: string
  onChange: (changes: Partial<KeyOptions>) => void
  onReset: () => void
}>

function KeyOptionsCard({
  generating,
  messages,
  options,
  passphraseError,
  onChange,
  onReset,
}: KeyOptionsCardProps) {
  const id = useId()
  const {
    algorithm,
    rsaKeySize,
    ecdsaCurve,
    comment,
    protectPrivateKey,
    passphrase,
    confirmation,
  } = options
  const invalidPassphrase = Boolean(passphraseError) && !passphrase
  const invalidConfirmation = Boolean(passphraseError) && Boolean(passphrase)

  return (
    <ToolPanelCard className="xl:sticky xl:top-6 xl:h-auto xl:self-start">
      <CardHeader className="border-b">
        <CardTitle>{messages.optionsTitle}</CardTitle>
        <CardDescription>{messages.optionsDescription}</CardDescription>
      </CardHeader>
      <ToolPanelCardContent className="gap-5">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-algorithm`}>
              {messages.algorithmLabel}
            </FieldLabel>
            <Select
              value={algorithm}
              onValueChange={(value) => {
                if (isSshKeyAlgorithm(value)) onChange({ algorithm: value })
              }}
            >
              <SelectTrigger
                id={`${id}-algorithm`}
                aria-describedby={`${id}-algorithm-help`}
                className="w-full min-w-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SSH_KEY_ALGORITHMS.map((choice) => (
                  <SelectItem key={choice} value={choice}>
                    {messages[ALGORITHM_LABELS[choice]]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription id={`${id}-algorithm-help`}>
              {algorithm === "mldsa44-ed25519"
                ? messages.postQuantumDescription
                : messages.algorithmDescription}
            </FieldDescription>
          </Field>

          {algorithm === "rsa" ? (
            <Field>
              <FieldLabel id={`${id}-size`}>{messages.rsaSizeLabel}</FieldLabel>
              <ToggleGroup
                type="single"
                value={String(rsaKeySize)}
                aria-labelledby={`${id}-size`}
                variant="outline"
                className="grid w-full grid-cols-3"
                onValueChange={(value) => {
                  const size = Number(value)
                  if (isRsaKeySize(size)) onChange({ rsaKeySize: size })
                }}
              >
                {RSA_KEY_SIZES.map((size) => (
                  <ToggleGroupItem
                    key={size}
                    value={String(size)}
                    className="w-full"
                  >
                    {size}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <FieldDescription>{messages.rsaSizeDescription}</FieldDescription>
            </Field>
          ) : null}

          {algorithm === "ecdsa" ? (
            <Field>
              <FieldLabel id={`${id}-curve`}>{messages.curveLabel}</FieldLabel>
              <ToggleGroup
                type="single"
                value={ecdsaCurve}
                aria-labelledby={`${id}-curve`}
                variant="outline"
                className="grid w-full grid-cols-3"
                onValueChange={(value) => {
                  if (isEcdsaCurve(value)) onChange({ ecdsaCurve: value })
                }}
              >
                {ECDSA_CURVES.map((curve) => (
                  <ToggleGroupItem key={curve} value={curve} className="w-full">
                    {curve}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
          ) : null}

          <Field>
            <FieldLabel htmlFor={`${id}-comment`}>
              {messages.commentLabel}
            </FieldLabel>
            <Input
              id={`${id}-comment`}
              name="comment"
              value={comment}
              placeholder={messages.commentPlaceholder}
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => onChange({ comment: event.target.value })}
            />
            <FieldDescription>{messages.commentDescription}</FieldDescription>
          </Field>

          <Field orientation="horizontal">
            <Checkbox
              id={`${id}-encrypt`}
              checked={protectPrivateKey}
              onCheckedChange={(checked) =>
                onChange({
                  protectPrivateKey: checked === true,
                  passphrase: "",
                  confirmation: "",
                })
              }
            />
            <FieldLabel htmlFor={`${id}-encrypt`}>
              {messages.protectPrivateKeyLabel}
            </FieldLabel>
          </Field>

          {protectPrivateKey ? (
            <>
              <Field data-invalid={invalidPassphrase || undefined}>
                <FieldLabel htmlFor={`${id}-passphrase`}>
                  {messages.passphraseLabel}
                </FieldLabel>
                <Input
                  id={`${id}-passphrase`}
                  type="password"
                  autoComplete="new-password"
                  required
                  value={passphrase}
                  aria-invalid={invalidPassphrase || undefined}
                  aria-describedby={
                    invalidPassphrase
                      ? `${id}-passphrase-error`
                      : `${id}-passphrase-help`
                  }
                  onChange={(event) =>
                    onChange({ passphrase: event.target.value })
                  }
                />
                <FieldDescription id={`${id}-passphrase-help`}>
                  {messages.passphraseDescription}
                </FieldDescription>
                {invalidPassphrase ? (
                  <FieldError id={`${id}-passphrase-error`}>
                    {passphraseError}
                  </FieldError>
                ) : null}
              </Field>
              <Field data-invalid={invalidConfirmation || undefined}>
                <FieldLabel htmlFor={`${id}-confirmation`}>
                  {messages.confirmPassphraseLabel}
                </FieldLabel>
                <Input
                  id={`${id}-confirmation`}
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmation}
                  aria-invalid={invalidConfirmation || undefined}
                  aria-describedby={
                    invalidConfirmation ? `${id}-confirmation-error` : undefined
                  }
                  onChange={(event) =>
                    onChange({ confirmation: event.target.value })
                  }
                />
                {invalidConfirmation ? (
                  <FieldError id={`${id}-confirmation-error`}>
                    {passphraseError}
                  </FieldError>
                ) : null}
              </Field>
            </>
          ) : null}
        </FieldGroup>
      </ToolPanelCardContent>
      <ToolPanelCardFooter className="justify-between border-t">
        <Button type="button" variant="ghost" size="sm" onClick={onReset}>
          <RefreshCcw data-icon="inline-start" />
          {messages.resetLabel}
        </Button>
        <Button type="submit" size="sm" disabled={generating}>
          {generating ? (
            <LoaderCircle data-icon="inline-start" className="animate-spin" />
          ) : null}
          {generating ? messages.generatingLabel : messages.generateLabel}
        </Button>
      </ToolPanelCardFooter>
    </ToolPanelCard>
  )
}

export { KeyOptionsCard }
