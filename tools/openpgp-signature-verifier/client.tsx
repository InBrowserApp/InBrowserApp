import { useEffect, useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileCheck, LoaderCircle, Upload } from "@workspace/ui/icons"

import {
  SignatureInputError,
  verifyFileSignature,
  type SignatureCheck,
} from "./core/verify"
import type { VerifierMessages } from "./messages"
import {
  VerificationResults,
  verificationSummary,
} from "./verification-results"

type Job =
  | { kind: "idle" | "running" | "cancelled" }
  | {
      kind: "error"
      error: "invalidSignature" | "invalidKey" | "unableToVerify"
    }
  | { kind: "complete"; results: SignatureCheck[] }

const signatureExtensions =
  ".asc,.sig,.sign,.gpg,.pgp,application/pgp-signature"
const keyExtensions = ".asc,.gpg,.pgp,.pub,.key,application/pgp-keys"

export default function OpenPgpSignatureVerifier({
  messages,
}: Readonly<{ messages: VerifierMessages }>) {
  const id = useId()
  const publicKeyPicker = useRef<HTMLInputElement>(null)
  const keyTextInput = useRef<HTMLTextAreaElement>(null)
  const verifyButton = useRef<HTMLButtonElement>(null)
  const active = useRef<AbortController>(null)
  const [file, setFile] = useState<File | null>(null)
  const [signature, setSignature] = useState<File | null>(null)
  const [keyFile, setKeyFile] = useState<File | null>(null)
  const [keyText, setKeyText] = useState("")
  const [job, setJob] = useState<Job>({ kind: "idle" })
  const publicKey = keyFile ?? keyText.trim()
  const ready = file !== null && signature !== null && Boolean(publicKey)
  const running = job.kind === "running"

  useEffect(
    () => () => {
      active.current?.abort()
      active.current = null
    },
    []
  )

  function clearJob(kind: "idle" | "cancelled" = "idle") {
    active.current?.abort()
    active.current = null
    setJob({ kind })
  }

  async function verify() {
    if (!file || !signature || !publicKey || active.current) return
    const controller = new AbortController()
    active.current = controller
    setJob({ kind: "running" })
    try {
      const results = await verifyFileSignature(
        { file, signature, publicKey },
        controller.signal
      )
      if (active.current === controller) setJob({ kind: "complete", results })
    } catch (error) {
      if (active.current === controller) {
        setJob({
          kind: "error",
          error:
            error instanceof SignatureInputError
              ? error.code
              : "unableToVerify",
        })
      }
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  const status =
    job.kind === "running"
      ? messages.verifying
      : job.kind === "cancelled"
        ? messages.cancelled
        : job.kind === "complete"
          ? messages[verificationSummary(job.results)]
          : ""

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2">
        <section className="grid min-w-0 gap-2" aria-labelledby={`${id}-file`}>
          <h2 className="text-sm font-medium" id={`${id}-file`}>
            {messages.file}
          </h2>
          <FileDropPicker
            name={file?.name ?? ""}
            accept=""
            formats={messages.anyType}
            labels={{
              chooseFile: messages.chooseFile,
              changeFile: messages.replaceFile,
              dropHint: messages.dropHint,
            }}
            onFile={(nextFile) => {
              clearJob()
              setFile(nextFile)
            }}
          />
        </section>
        <section
          className="grid min-w-0 gap-2"
          aria-labelledby={`${id}-signature`}
        >
          <h2 className="text-sm font-medium" id={`${id}-signature`}>
            {messages.signature}
          </h2>
          <FileDropPicker
            name={signature?.name ?? ""}
            accept={signatureExtensions}
            formats=".asc, .sig, .sign, .gpg, .pgp"
            icon={FileCheck}
            labels={{
              chooseFile: messages.chooseSignature,
              changeFile: messages.replaceSignature,
              dropHint: messages.dropHint,
            }}
            onFile={(nextFile) => {
              clearJob()
              setSignature(nextFile)
            }}
          />
        </section>
      </div>
      <Card>
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle id={`${id}-key`}>{messages.publicKey}</CardTitle>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="min-h-11 sm:min-h-0"
            onClick={() => publicKeyPicker.current?.click()}
          >
            <Upload data-icon="inline-start" />
            {messages.chooseKey}
          </Button>
          <input
            ref={publicKeyPicker}
            type="file"
            accept={keyExtensions}
            hidden
            onChange={(event) => {
              const nextFile = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (nextFile) {
                clearJob()
                setKeyText("")
                setKeyFile(nextFile)
              }
            }}
          />
        </CardHeader>
        <CardContent>
          {keyFile ? (
            <div className="flex min-w-0 flex-wrap items-center gap-3 rounded-lg border p-3">
              <p className="min-w-0 flex-1 basis-24 text-sm font-medium wrap-anywhere">
                <bdi>{keyFile.name}</bdi>
              </p>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="min-h-11 sm:min-h-0"
                onClick={() => {
                  clearJob()
                  setKeyFile(null)
                  requestAnimationFrame(() => keyTextInput.current?.focus())
                }}
              >
                {messages.removeKey}
              </Button>
            </div>
          ) : (
            <Textarea
              ref={keyTextInput}
              aria-labelledby={`${id}-key`}
              placeholder={messages.pasteKey}
              className="field-sizing-fixed h-32 max-h-[45vh] resize-y font-mono rtl:placeholder:text-right rtl:placeholder:[direction:rtl]"
              dir="ltr"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              value={keyText}
              onChange={(event) => {
                clearJob()
                setKeyText(event.currentTarget.value)
              }}
            />
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          ref={verifyButton}
          type="button"
          disabled={!ready}
          aria-disabled={running || undefined}
          className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
          onClick={() => void verify()}
        >
          {running ? (
            <LoaderCircle
              data-icon="inline-start"
              className="motion-safe:animate-spin"
            />
          ) : (
            <FileCheck data-icon="inline-start" />
          )}
          {running ? messages.verifying : messages.verify}
        </Button>
        {running && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11 sm:min-h-0"
            onClick={() => {
              clearJob("cancelled")
              verifyButton.current?.focus()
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
        {status}
      </p>
      {job.kind === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {messages[job.error]}
        </p>
      )}
      {job.kind === "complete" && (
        <VerificationResults checks={job.results} messages={messages} />
      )}
    </div>
  )
}
