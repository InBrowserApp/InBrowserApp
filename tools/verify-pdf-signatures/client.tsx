import { useEffect, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import { FileCheck, Search, LoaderCircle } from "@workspace/ui/icons"
import { SignatureResults } from "./results"
import exampleUrl from "./sample-signed.pdf?url"
import type { Messages, SignatureResult } from "./types"

type Source = { name: string; sample: boolean; results: SignatureResult[] }
type Request = {
  name: string
  state: "checking" | "openError" | "protectedError"
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const [request, setRequest] = useState<Request>()
  const active = useRef<AbortController>(null)

  useEffect(() => () => active.current?.abort(), [])

  async function open(file?: File) {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    const { signal } = controller
    const sample = !file
    const name = file?.name ?? "sample-signed.pdf"
    setRequest({ name, state: "checking" })
    try {
      const { verifyPdf } = await import("./verify")
      if (!file) {
        const response = await fetch(exampleUrl, { signal })
        if (!response.ok) throw new Error("Sample PDF unavailable")
        file = new File([await response.blob()], name, {
          type: "application/pdf",
        })
      }
      const result = await verifyPdf(file, signal)
      if (signal.aborted) return
      if ("error" in result && result.error) {
        setRequest({ name, state: result.error })
        return
      }
      setSource({ name, sample, results: result.results })
      setRequest(undefined)
    } catch {
      if (!signal.aborted) setRequest({ name, state: "openError" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  const checking = request?.state === "checking"
  const numbers = new Intl.NumberFormat(lang)
  const summary =
    source &&
    (source.results.length
      ? m.results.replace("{count}", numbers.format(source.results.length))
      : m.emptyTitle)

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? (checking ? request.name : "")}
        compactName
        icon={FileCheck}
        accept=".pdf,application/pdf"
        formats="PDF"
        labels={{
          chooseFile: m.open,
          changeFile: m.change,
          dropHint: m.drop,
          privacy: m.privacy,
        }}
        example={{ label: m.sample, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      <p
        role="status"
        className={
          checking
            ? "flex items-center gap-2 p-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {checking ? (
          <>
            <LoaderCircle
              className="size-4 shrink-0 animate-spin"
              aria-hidden="true"
            />
            <span className="min-w-0 wrap-anywhere">
              {m.checking} {source && <bdi>{request.name}</bdi>}
            </span>
          </>
        ) : (
          summary
        )}
      </p>
      {request && request.state !== "checking" && (
        <Alert variant="destructive">
          <AlertTitle className="wrap-anywhere">
            <bdi>{request.name}</bdi>
          </AlertTitle>
          <AlertDescription>{m[request.state]}</AlertDescription>
        </Alert>
      )}
      {source &&
        (source.results.length ? (
          <SignatureResults
            lang={lang}
            messages={m}
            results={source.results}
            sample={source.sample}
          />
        ) : (
          <Alert>
            <Search aria-hidden="true" />
            <AlertTitle>{m.emptyTitle}</AlertTitle>
            <AlertDescription>{m.emptyBody}</AlertDescription>
          </Alert>
        ))}
    </div>
  )
}
