import { useEffect, useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import {
  Download,
  FileCheck,
  LoaderCircle,
  Lock,
  LockOpen,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import type {
  AgeRequest,
  AgeResponse,
  Credential,
  Mode,
} from "./core/operation"
import { CredentialFields } from "./credential-fields"
import type { AgeMessages } from "./messages"

type Job = { kind: "idle" | "running" | "cancelled" } | AgeResponse

export function AgePanel({
  mode,
  lang,
  messages,
}: Readonly<{ mode: Mode; lang: string; messages: AgeMessages }>) {
  const methodId = useId()
  const active = useRef<Worker>(null)
  const action = useRef<HTMLButtonElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [credential, setCredential] = useState<Credential>({
    kind: "passphrase",
    value: "",
  })
  const [job, setJob] = useState<Job>({ kind: "idle" })
  const isEncrypt = mode === "encrypt"
  const running = job.kind === "running"
  const keyLabel = isEncrypt ? messages.recipientKeys : messages.secretKey
  const { value } = credential
  const hasCredential =
    typeof value !== "string" ||
    (credential.kind === "keys" ? value.trim() !== "" : value !== "")
  const ready = file !== null && hasCredential
  const activeLabel = isEncrypt ? messages.encrypting : messages.decrypting
  const doneLabel = isEncrypt ? messages.encrypted : messages.decrypted
  const ActionIcon = isEncrypt ? Lock : LockOpen
  const failed: AgeResponse = {
    kind: "error",
    error: isEncrypt ? "encryptFailed" : "decryptFailed",
  }

  useEffect(
    () => () => {
      active.current?.terminate()
      active.current = null
    },
    []
  )

  function reset(kind: "idle" | "cancelled" = "idle") {
    active.current?.terminate()
    active.current = null
    setJob({ kind })
  }

  function updateCredential(next: Credential) {
    reset()
    setCredential(next)
  }

  function operate() {
    if (!file || !ready || active.current) return
    try {
      const worker = new Worker(
        new URL("./operation.worker.ts", import.meta.url),
        { type: "module" }
      )
      active.current = worker
      setJob({ kind: "running" })
      const finish = (response: AgeResponse) => {
        if (active.current !== worker) return
        active.current = null
        worker.terminate()
        setJob(response)
      }
      worker.onmessage = ({ data }: MessageEvent<AgeResponse>) => finish(data)
      worker.onerror = (event) => {
        event.preventDefault()
        finish(failed)
      }
      worker.postMessage({ mode, file, credential } satisfies AgeRequest)
    } catch {
      active.current?.terminate()
      active.current = null
      setJob(failed)
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept=""
        formats={isEncrypt ? messages.anyType : messages.ageFormat}
        icon={isEncrypt ? undefined : Lock}
        labels={{
          chooseFile: isEncrypt
            ? messages.chooseFile
            : messages.chooseEncrypted,
          changeFile: messages.replaceFile,
          dropHint: messages.dropHint,
        }}
        onFile={(next) => {
          reset()
          setFile(next)
        }}
      />
      <Card>
        <CardContent className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
          <Field className="min-w-0">
            <FieldLabel htmlFor={methodId}>{messages.method}</FieldLabel>
            <Select
              value={credential.kind}
              dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
              onValueChange={(value) =>
                updateCredential(
                  value === "keys"
                    ? { kind: "keys", value: "" }
                    : { kind: "passphrase", value: "" }
                )
              }
            >
              <SelectTrigger
                id={methodId}
                className="min-h-11 w-full sm:min-h-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="passphrase">
                    {messages.passphrase}
                  </SelectItem>
                  <SelectItem value="keys">{keyLabel}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <CredentialFields
            key={credential.kind}
            mode={mode}
            messages={messages}
            credential={credential}
            onChange={updateCredential}
          />
        </CardContent>
      </Card>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          ref={action}
          disabled={!ready}
          aria-disabled={running || undefined}
          className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
          onClick={operate}
        >
          {running ? (
            <LoaderCircle
              className="motion-safe:animate-spin"
              data-icon="inline-start"
            />
          ) : (
            <ActionIcon data-icon="inline-start" />
          )}
          {running
            ? activeLabel
            : isEncrypt
              ? messages.encrypt
              : messages.decrypt}
        </Button>
        {running && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11 sm:min-h-0"
            onClick={() => {
              reset("cancelled")
              action.current?.focus()
            }}
          >
            {messages.cancel}
          </Button>
        )}
      </div>
      <p
        role="status"
        className={
          job.kind === "cancelled" ? "text-sm text-muted-foreground" : "sr-only"
        }
      >
        {running
          ? activeLabel
          : job.kind === "cancelled"
            ? messages.cancelled
            : job.kind === "done"
              ? doneLabel
              : ""}
      </p>
      {job.kind === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {messages[job.error]}
        </p>
      )}
      {job.kind === "done" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="size-4 shrink-0" aria-hidden="true" />
              {doneLabel}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <div className="grid min-w-0 gap-1">
              <p className="font-mono wrap-anywhere">
                <bdi>{job.result.name}</bdi>
              </p>
              <p className="text-sm text-muted-foreground">
                <bdi>{fileSizeFormatter(lang)(job.result.blob.size)}</bdi>
              </p>
            </div>
            <Button
              type="button"
              className="min-h-11 sm:min-h-0"
              onClick={() => downloadBlob(job.result.blob, job.result.name)}
            >
              <Download data-icon="inline-start" />
              {messages.download}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
