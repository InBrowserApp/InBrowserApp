import { useEffect, useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { List } from "@workspace/ui/icons"

import { BatchResults } from "./batch-results"
import { convertMacToIpv6LinkLocal } from "./core/mac-to-ipv6-link-local"
import type englishMessages from "./messages/en.json"

export type MacToIpv6LinkLocalMessages = typeof englishMessages

const DEFAULT_MAC = "aa:bb:cc:dd:ee:ff"
const MAC_STORAGE_KEY =
  "tools:mac-address-to-ipv6-link-local-address-converter:mac"
const NETWORK_INTERFACE_STORAGE_KEY =
  "tools:mac-address-to-ipv6-link-local-address-converter:network-interface"
const LEGACY_MAC_STORAGE_KEY = "tools:mac-to-ipv6-link-local:mac"
const LEGACY_NETWORK_INTERFACE_STORAGE_KEY =
  "tools:mac-to-ipv6-link-local:network-interface"
const BATCH_PLACEHOLDER = "00:11:22:33:44:55\nAA-BB-CC-DD-EE-FF\n0011.2233.4455"

function MacToIpv6LinkLocalClient({
  lang,
  messages,
}: {
  lang: string
  messages: MacToIpv6LinkLocalMessages
}) {
  const macInputId = useId()
  const networkInterfaceInputId = useId()
  const [mac, setMac] = useState(DEFAULT_MAC)
  const [networkInterface, setNetworkInterface] = useState("")
  const [mode, setMode] = useState<"single" | "batch">("single")
  const [batchInput, setBatchInput] = useState("")

  useEffect(() => {
    const storedMac =
      window.localStorage.getItem(MAC_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_MAC_STORAGE_KEY)
    if (storedMac !== null) setMac(storedMac)
    const storedNetworkInterface =
      window.localStorage.getItem(NETWORK_INTERFACE_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_NETWORK_INTERFACE_STORAGE_KEY)
    if (storedNetworkInterface !== null)
      setNetworkInterface(storedNetworkInterface)
  }, [])

  useEffect(() => {
    window.localStorage.setItem(MAC_STORAGE_KEY, mac)
  }, [mac])

  useEffect(() => {
    window.localStorage.setItem(NETWORK_INTERFACE_STORAGE_KEY, networkInterface)
  }, [networkInterface])

  const result = convertMacToIpv6LinkLocal(mac, networkInterface)
  const displayValue = result.status === "success" ? result.ipv6 : ""
  const invalid = result.status === "invalid"

  return (
    <div className="grid gap-4">
      <ToggleGroup
        type="single"
        dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
        aria-label={messages.modeLabel}
        value={mode}
        onValueChange={(value) => {
          if (value === "single" || value === "batch") setMode(value)
        }}
        className="w-fit max-w-full rounded-xl bg-muted/40 p-1"
      >
        <ToggleGroupItem
          value="single"
          className="min-h-10 data-[state=on]:bg-background data-[state=on]:shadow-sm"
        >
          {messages.singleMode}
        </ToggleGroupItem>
        <ToggleGroupItem
          value="batch"
          className="min-h-10 data-[state=on]:bg-background data-[state=on]:shadow-sm"
        >
          <List className="size-4" aria-hidden="true" />
          {messages.batchMode}
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <Card className="min-w-0">
          <CardContent>
            <FieldGroup className="gap-4">
              {mode === "batch" ? (
                <Field>
                  <FieldContent>
                    <FieldLabel htmlFor={macInputId}>
                      {messages.batchLabel}
                    </FieldLabel>
                    <Textarea
                      id={macInputId}
                      value={batchInput}
                      onChange={(event) =>
                        setBatchInput(event.currentTarget.value)
                      }
                      placeholder={BATCH_PLACEHOLDER}
                      spellCheck={false}
                      dir="ltr"
                      className="min-h-40 font-mono text-base"
                      aria-describedby={`${macInputId}-hint`}
                    />
                    <FieldDescription id={`${macInputId}-hint`}>
                      {messages.batchHint}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              ) : (
                <Field data-invalid={invalid || undefined}>
                  <FieldContent>
                    <FieldLabel htmlFor={macInputId}>
                      {messages.macLabel}
                    </FieldLabel>
                    <Input
                      id={macInputId}
                      name="mac"
                      autoComplete="off"
                      spellCheck={false}
                      dir="ltr"
                      value={mac}
                      aria-invalid={invalid}
                      aria-describedby={
                        invalid ? `${macInputId}-error` : undefined
                      }
                      placeholder={messages.macPlaceholder}
                      className="h-11 font-mono text-base"
                      onChange={(event) => setMac(event.currentTarget.value)}
                    />
                    {invalid && (
                      <FieldError id={`${macInputId}-error`}>
                        {messages.invalidAddress}
                      </FieldError>
                    )}
                  </FieldContent>
                </Field>
              )}

              <Field>
                <FieldContent>
                  <FieldLabel htmlFor={networkInterfaceInputId}>
                    {messages.networkInterfaceLabel}
                  </FieldLabel>
                  <Input
                    id={networkInterfaceInputId}
                    name="network-interface"
                    autoComplete="off"
                    spellCheck={false}
                    dir="ltr"
                    value={networkInterface}
                    placeholder={messages.networkInterfacePlaceholder}
                    className="h-11 font-mono text-base"
                    onChange={(event) =>
                      setNetworkInterface(event.currentTarget.value)
                    }
                  />
                </FieldContent>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        {mode === "batch" ? (
          <BatchResults
            input={batchInput}
            networkInterface={networkInterface}
            messages={messages}
          />
        ) : (
          <Card className="min-w-0">
            <CardHeader>
              <CardTitle>{messages.resultLabel}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/30 p-4">
                <p className="min-w-0 font-mono text-lg font-medium wrap-anywhere">
                  <bdi dir="ltr">{displayValue || "—"}</bdi>
                </p>
                <ToolCopyButton
                  value={displayValue}
                  copyLabel={messages.copyLabel}
                  copiedLabel={messages.copiedLabel}
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default MacToIpv6LinkLocalClient
