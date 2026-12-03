import { useEffect, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  FileText,
  Folder,
  LoaderCircle,
  TriangleAlert,
} from "@workspace/ui/icons"

import { inspectPackage, ManifestError, readCpl } from "./inspect"
import { CompositionCard, FolderReport } from "./report"
import type { PackageReport } from "./inspect"
import type { Composition } from "./manifests"
import type messages from "./messages/en.json"

type Selection = { name: string; kind: "folder" | "cpl" }
type View =
  | { status: "reading" }
  | { status: "error"; code: "assetMapError" | "cplError" | "readError" }
  | { status: "folder"; report: PackageReport }
  | { status: "cpl"; composition: Composition }

export default function DcpPackageChecker({
  messages: m,
  lang,
}: {
  messages: typeof messages
  lang: string
}) {
  const folderInput = useRef<HTMLInputElement>(null)
  const cplInput = useRef<HTMLInputElement>(null)
  const request = useRef(0)
  const [selection, setSelection] = useState<Selection>()
  const [view, setView] = useState<View>()
  const [index, setIndex] = useState(0)

  useEffect(
    () => () => {
      request.current++
    },
    []
  )

  async function open(files: File[], kind: "folder" | "cpl") {
    const first = files[0]
    if (!first) return
    const current = ++request.current
    const folderName = first.webkitRelativePath.split("/")[0]
    setSelection({
      name: kind === "folder" && folderName ? folderName : first.name,
      kind,
    })
    setView({ status: "reading" })
    setIndex(0)
    try {
      const next: View =
        kind === "folder"
          ? { status: "folder", report: await inspectPackage(files) }
          : { status: "cpl", composition: await readCpl(first) }
      if (request.current === current) setView(next)
    } catch (error) {
      if (request.current === current) {
        setView({
          status: "error",
          code: error instanceof ManifestError ? error.code : "readError",
        })
      }
    }
  }

  const compositions =
    view?.status === "folder"
      ? view.report.compositions
      : view?.status === "cpl"
        ? [view.composition]
        : []
  const SelectedIcon = selection?.kind === "folder" ? Folder : FileText
  const working = view?.status === "reading"
  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <div
            className={`flex flex-wrap items-center gap-3 rounded-lg border border-dashed bg-muted/25 ${selection ? "p-3" : "min-h-40 justify-center p-5"}`}
          >
            <input
              ref={folderInput}
              type="file"
              {...{ webkitdirectory: "" }}
              className="hidden"
              onChange={(event) => {
                void open(Array.from(event.currentTarget.files ?? []), "folder")
                event.currentTarget.value = ""
              }}
            />
            <input
              ref={cplInput}
              type="file"
              className="hidden"
              onChange={(event) => {
                void open(Array.from(event.currentTarget.files ?? []), "cpl")
                event.currentTarget.value = ""
              }}
            />
            {selection && (
              <p className="flex min-w-0 grow items-center gap-2 text-sm font-medium wrap-anywhere">
                <SelectedIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted-foreground"
                />
                <bdi>{selection.name}</bdi>
              </p>
            )}
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <Button
                type="button"
                className="min-h-11"
                onClick={() => folderInput.current?.click()}
              >
                <Folder aria-hidden="true" />
                {selection?.kind === "folder" ? m.changeFolder : m.chooseFolder}
              </Button>
              <Button
                type="button"
                className="min-h-11"
                variant="outline"
                onClick={() => cplInput.current?.click()}
              >
                <FileText aria-hidden="true" />
                {m.chooseCpl}
              </Button>
            </div>
            {!selection && (
              <p className="w-full text-center text-sm text-muted-foreground">
                {m.folderHint}
              </p>
            )}
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <p
        role="status"
        className={working ? "flex items-center gap-2 text-sm" : "sr-only"}
      >
        {working && (
          <>
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
            {m.reading}
          </>
        )}
      </p>
      {view?.status === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m[view.code]}</AlertDescription>
        </Alert>
      )}
      {view?.status === "folder" && (
        <FolderReport report={view.report} lang={lang} m={m} />
      )}
      {compositions.length > 0 && (
        <CompositionCard
          compositions={compositions}
          index={index}
          change={setIndex}
          lang={lang}
          m={m}
        />
      )}
      {view?.status === "cpl" && (
        <p className="text-sm text-muted-foreground">{m.cplOnly}</p>
      )}
    </div>
  )
}
