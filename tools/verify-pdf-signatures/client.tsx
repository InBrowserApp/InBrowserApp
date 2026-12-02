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

type Source = {
  id: number
  name: string
  sample: boolean
  results: SignatureResult[]
}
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
      setSource((previous) => ({
        id: (previous?.id ?? 0) + 1,
        name,
        sample,
        results: result.results,
      }))
      setRequest(undefined)
    } catch {
      if (!signal.aborted) setRequest({ name, state: "openError" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  const checking = request?.state === "checking"
  const numbers = new Intl.NumberFormat(lang)
  const count = source?.results.length ?? 0
  const title = m.results.replace("{count}", numbers.format(count))
  const summary = count > 0 ? title : m.emptyTitle
  const announce = source && !request && (!source.sample || count === 0)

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
          announce && summary
        )}
      </p>
      {request && request.state !== "checking" && (
        <Alert variant="destructive" className="text-start">
          <AlertTitle className="wrap-anywhere">
            <bdi>{request.name}</bdi>
          </AlertTitle>
          <AlertDescription>{m[request.state]}</AlertDescription>
        </Alert>
      )}
      {source &&
        (count > 0 ? (
          <SignatureResults
            key={source.id}
            lang={lang}
            messages={m}
            results={source.results}
            title={title}
            sample={source.sample}
            previous={Boolean(request)}
          />
        ) : (
          <Alert role={undefined} className="text-start">
            <Search aria-hidden="true" />
            <AlertTitle>
              <span>{m.emptyTitle}</span>
              {request && (
                <span className="ms-2 text-xs font-normal text-muted-foreground">
                  {m.previousResult}
                </span>
              )}
            </AlertTitle>
            <AlertDescription>{m.emptyBody}</AlertDescription>
          </Alert>
        ))}
    </div>
  )
}
