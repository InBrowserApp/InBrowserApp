import { useEffect, useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronDown, LoaderCircle, TriangleAlert } from "@workspace/ui/icons"
import {
  isPdfaProfile,
  profileLabel,
  profiles,
  type ProfileSelection,
  type Report,
  type ValidationError,
  type ValidationRequest,
  type ValidationResponse,
} from "./engine/protocol"
import { ValidationReport } from "./report"
import sampleUrl from "./sample-pdfa-2b.pdf?url"
import type { Messages } from "./types"

type Input = File | "sample"
type Job =
  | { status: "loading" | "checking" | "cancelled" | "incomplete" }
  | {
      status: "failed"
      error: Exclude<ValidationError, "incomplete"> | "sampleError"
    }
  | { status: "done"; report: Report }

const sampleName = "sample-pdfa-2b.pdf"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState<Input>()
  const [selection, setSelection] = useState<ProfileSelection>("auto")
  const [job, setJob] = useState<Job>()
  const active = useRef<AbortController>(null)
  const worker = useRef<Worker>(null)
  const action = useRef<HTMLButtonElement>(null)
  const desktopLink = useRef<HTMLAnchorElement>(null)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const profileId = useId()
  const hintId = useId()
  const filename = input === "sample" ? sampleName : (input?.name ?? "")
  const busy = job?.status === "loading" || job?.status === "checking"
  const canRetry =
    job?.status === "cancelled" ||
    (job?.status === "failed" &&
      (job.error === "engineError" || job.error === "sampleError"))
  const [beforeVeraPdf, ...afterVeraPdf] = m.incomplete.split("veraPDF")

  function discardWorker() {
    worker.current?.terminate()
    worker.current = null
  }

  function stop() {
    active.current?.abort()
    active.current = null
    discardWorker()
  }

  useEffect(() => stop, [])

  useEffect(() => {
    if (document.activeElement === document.body) {
      const target =
        job?.status === "done"
          ? resultHeading.current
          : job?.status === "incomplete"
            ? desktopLink.current
            : action.current
      target?.focus({ preventScroll: true })
    }
  }, [job?.status])

  async function validate(source: Input, profile: ProfileSelection) {
    if (active.current) stop()
    const controller = new AbortController()
    active.current = controller
    const { signal } = controller
    setInput(source)
    setJob({ status: worker.current ? "checking" : "loading" })

    const fail = (error: ValidationError | "sampleError") => {
      if (signal.aborted) return
      active.current = null
      if (error === "engineError" || error === "incomplete") discardWorker()
      setJob(
        error === "incomplete"
          ? { status: "incomplete" }
          : { status: "failed", error }
      )
    }

    let file: File
    if (source === "sample") {
      try {
        const response = await fetch(sampleUrl, { signal })
        if (!response.ok) throw new Error("Sample unavailable")
        file = new File([await response.blob()], sampleName, {
          type: "application/pdf",
        })
      } catch {
        fail("sampleError")
        return
      }
      if (signal.aborted) return
    } else {
      file = source
    }

    try {
      const validator = (worker.current ??= new Worker(
        new URL("./engine/validate.worker.ts", import.meta.url),
        { type: "module" }
      ))
      validator.onmessage = ({ data }: MessageEvent<ValidationResponse>) => {
        if (signal.aborted) return
        if (data.status === "failed") {
          fail(data.error)
          return
        }
        if (data.status === "done") active.current = null
        setJob(data)
      }
      validator.onerror = () => fail("engineError")
      validator.onmessageerror = () => fail("engineError")
      validator.postMessage({
        file,
        selection: profile,
      } satisfies ValidationRequest)
    } catch {
      fail("engineError")
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={filename}
        compactName
        accept=".pdf,application/pdf"
        formats="PDF"
        labels={{
          chooseFile: m.open,
          changeFile: m.change,
          dropHint: m.drop,
          privacy: m.privacy,
        }}
        example={{
          label: m.sample,
          onClick: () => void validate("sample", selection),
        }}
        onFile={(file) => void validate(file, selection)}
      />
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <div className="grid min-w-0 items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <label
                htmlFor={profileId}
                className="mb-1.5 block text-sm font-medium"
              >
                {m.target}
              </label>
              <div className="relative w-full sm:w-48">
                <select
                  id={profileId}
                  aria-describedby={selection === "auto" ? hintId : undefined}
                  value={selection}
                  onChange={(event) => {
                    const profile = event.currentTarget.value
                    if (profile !== "auto" && !isPdfaProfile(profile)) return
                    setSelection(profile)
                    if (input) void validate(input, profile)
                  }}
                  className="min-h-11 w-full appearance-none rounded-lg border border-input bg-background py-2 ps-2.5 pe-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-8"
                >
                  <option value="auto">{m.automatic}</option>
                  {profiles.map((profile) => (
                    <option key={profile} value={profile}>
                      {profileLabel(profile)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>
            {selection === "auto" && (
              <p
                id={hintId}
                className="text-xs text-muted-foreground sm:col-start-1 sm:row-start-2"
              >
                {m.automaticHint}
              </p>
            )}
            {input && (busy || canRetry) && (
              <Button
                ref={action}
                type="button"
                className="min-h-11 w-fit sm:col-start-2 sm:row-start-1 sm:min-h-8"
                variant={busy ? "outline" : "default"}
                onClick={() => {
                  if (busy) {
                    stop()
                    setJob({ status: "cancelled" })
                  } else {
                    void validate(input, selection)
                  }
                }}
              >
                {busy ? m.cancel : m.retry}
              </Button>
            )}
          </div>
          {busy && (
            <p
              role="status"
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <LoaderCircle
                className="size-4 shrink-0 motion-safe:animate-spin"
                aria-hidden="true"
              />
              {job.status === "loading" ? m.loading : m.checking}
            </p>
          )}
          {job?.status === "cancelled" && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.cancelled}
            </p>
          )}
          {job?.status === "failed" && (
            <Alert variant="destructive" className="text-start">
              <AlertDescription>{m[job.error]}</AlertDescription>
            </Alert>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
      {job?.status === "incomplete" && (
        <Alert role="status" className="text-start">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>
            {beforeVeraPdf}
            <a
              ref={desktopLink}
              href="https://verapdf.org/software/"
              target="_blank"
              rel="noreferrer"
            >
              <bdi>veraPDF</bdi>
            </a>
            {afterVeraPdf.join("veraPDF")}
          </AlertDescription>
        </Alert>
      )}
      {job?.status === "done" && (
        <ValidationReport
          filename={filename}
          report={job.report}
          lang={lang}
          messages={m}
          headingRef={resultHeading}
        />
      )}
    </div>
  )
}
