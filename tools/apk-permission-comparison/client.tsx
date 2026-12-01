import {
  useId,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react"

import type { ManifestInfo } from "@workspace/android-manifest/read"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowLeftRight, FileCog, LoaderCircle } from "@workspace/ui/icons"

import { comparePermissions } from "./core/compare"
import type { ComparisonMessages } from "./messages"
import { Results } from "./results"

type Slot = { file: File } & (
  | { kind: "reading" | "missing" | "invalid" }
  | { kind: "ready"; info: ManifestInfo }
)

function loadApk(file: File, setSlot: Dispatch<SetStateAction<Slot | null>>) {
  const reading: Slot = { file, kind: "reading" }
  setSlot(reading)
  function finish(result: Slot) {
    setSlot((current) => (current === reading ? result : current))
  }
  void import("@workspace/android-manifest/read")
    .then(({ openApkInfo }) => openApkInfo(file))
    .then((info) =>
      finish(info ? { kind: "ready", file, info } : { kind: "missing", file })
    )
    .catch(() => finish({ kind: "invalid", file }))
}

function ApkPicker({
  name,
  slot,
  messages,
  onFile,
}: Readonly<{
  name: string
  slot: Slot | null
  messages: ComparisonMessages
  onFile: (file: File) => void
}>) {
  const id = useId()
  const info = slot?.kind === "ready" ? slot.info : null
  const version =
    info?.versionName && info.versionCode
      ? `${info.versionName} (${info.versionCode})`
      : info?.versionName || info?.versionCode

  return (
    <section aria-labelledby={id} className="grid min-w-0 gap-2">
      <h2 id={id} className="text-sm font-medium">
        {name}
      </h2>
      <FileDropPicker
        name={slot?.file.name ?? ""}
        accept=".apk,application/vnd.android.package-archive"
        icon={FileCog}
        formats=".apk"
        labels={{
          chooseFile: messages.chooseApk,
          changeFile: messages.replaceApk,
          dropHint: messages.dropHint,
        }}
        onFile={onFile}
      />
      <p
        role="status"
        className={
          slot?.kind === "reading"
            ? "flex items-center gap-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {slot?.kind === "reading" && (
          <>
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
            {messages.reading}
          </>
        )}
      </p>
      {(slot?.kind === "missing" || slot?.kind === "invalid") && (
        <p role="alert" className="text-sm text-destructive">
          {messages[slot.kind]}
        </p>
      )}
      {info && (
        <dl className="grid min-w-0 grid-cols-[minmax(0,1fr)_fit-content(35%)] gap-2 rounded-lg border p-3 text-sm">
          <div className="grid min-w-0 content-start gap-1">
            <dt className="text-xs text-muted-foreground">
              {messages.packageName}
            </dt>
            <dd className="font-mono wrap-anywhere">
              <bdi dir="ltr">{info.packageName || messages.unspecified}</bdi>
            </dd>
          </div>
          <div className="grid min-w-0 content-start gap-1">
            <dt className="text-xs text-muted-foreground">
              {messages.version}
            </dt>
            <dd className="wrap-anywhere">
              <bdi>{version || messages.unspecified}</bdi>
            </dd>
          </div>
        </dl>
      )}
    </section>
  )
}

export default function ApkPermissionComparison({
  lang,
  messages,
}: Readonly<{ lang: string; messages: ComparisonMessages }>) {
  const [older, setOlder] = useState<Slot | null>(null)
  const [newer, setNewer] = useState<Slot | null>(null)
  const diff = useMemo(
    () =>
      older?.kind === "ready" && newer?.kind === "ready"
        ? comparePermissions(older.info.declarations, newer.info.declarations)
        : null,
    [older, newer]
  )
  const oldPackage = older?.kind === "ready" ? older.info.packageName : null
  const newPackage = newer?.kind === "ready" ? newer.info.packageName : null

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-2">
        <ApkPicker
          name={messages.oldApk}
          slot={older}
          messages={messages}
          onFile={(file) => loadApk(file, setOlder)}
        />
        <ApkPicker
          name={messages.newApk}
          slot={newer}
          messages={messages}
          onFile={(file) => loadApk(file, setNewer)}
        />
      </div>
      <p role="status" className="sr-only">
        {diff && messages.differences}
      </p>
      {diff && (
        <>
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11 sm:min-h-0"
              onClick={() => {
                setOlder(newer)
                setNewer(older)
              }}
            >
              <ArrowLeftRight data-icon="inline-start" />
              {messages.swap}
            </Button>
            {oldPackage && newPackage && oldPackage !== newPackage && (
              <p className="text-sm text-muted-foreground">
                {messages.differentPackages}
              </p>
            )}
          </div>
          <Results diff={diff} lang={lang} messages={messages} />
        </>
      )}
    </div>
  )
}
