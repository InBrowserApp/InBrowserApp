import { useEffect, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Box, Download, FileArchive, FileImage } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import type English from "./messages/en.json"
import type { PackageResult } from "./unpack.worker"

const browserImages = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
])

async function example() {
  const response = await fetch(new URL("./cargo-crate.glb", import.meta.url))
  if (!response.ok) throw new Error("Could not open the example GLB")
  return new File([await response.blob()], "cargo-crate.glb", {
    type: "model/gltf-binary",
  })
}

function TextureRow({ file, label }: { file: File; label: string }) {
  const [resource, setResource] = useState<{
    file: File
    url: string
    showThumbnail: boolean
  }>()
  const texture = resource?.file === file ? resource : undefined

  useEffect(() => {
    const url = URL.createObjectURL(file)
    setResource({ file, url, showThumbnail: browserImages.has(file.type) })
    return () => URL.revokeObjectURL(url)
  }, [file])

  return (
    <li className="flex min-w-0 flex-wrap items-center gap-3 rounded-xl border p-3">
      <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-md border bg-muted/35">
        {texture?.showThumbnail ? (
          <img
            src={texture.url}
            alt=""
            loading="lazy"
            className="size-full object-contain"
            onError={() =>
              setResource((current) =>
                current === texture
                  ? { ...texture, showThumbnail: false }
                  : current
              )
            }
          />
        ) : (
          <FileImage
            className="size-6 text-muted-foreground"
            aria-hidden="true"
          />
        )}
      </div>
      <p className="min-w-0 flex-1 basis-24 font-medium wrap-anywhere">
        <bdi>{file.name}</bdi>
      </p>
      {texture && (
        <Button asChild variant="outline" className="min-h-11">
          <a
            href={texture.url}
            download={file.name}
            data-astro-prefetch="false"
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {label}
            <span className="sr-only"> {file.name}</span>
          </a>
        </Button>
      )}
    </li>
  )
}

export default function Client({ messages: m }: { messages: typeof English }) {
  const [name, setName] = useState("")
  const { result, status, run } = useMeshWorker<PackageResult>(
    example,
    () =>
      new Worker(new URL("./unpack.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const unpacked = status ? undefined : result
  const output = unpacked?.data.kind === "ready" ? unpacked.data : undefined
  const failure =
    status === "failed"
      ? m.failed
      : unpacked?.data.kind === "unsupported"
        ? m.unsupported
        : undefined

  function open(file?: File) {
    setName(file?.name ?? "")
    void run(file)
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name || unpacked?.file.name || ""}
        accept=".glb,model/gltf-binary"
        formats=".glb"
        icon={Box}
        labels={m}
        example={{ label: m.example, onClick: () => open() }}
        onFile={open}
      />
      <p
        role="status"
        className={
          status === "working" ? "flex items-center gap-2 text-sm" : "sr-only"
        }
      >
        {status === "working" && (
          <>
            <Spinner aria-hidden="true" />
            {m.working}
          </>
        )}
      </p>
      {failure && (
        <Alert variant="destructive">
          <AlertDescription>{failure}</AlertDescription>
        </Alert>
      )}
      {output && (
        <>
          {output.external.length > 0 && (
            <Alert>
              <AlertDescription>
                <p>{m.external}</p>
                <ul className="list-disc space-y-1 ps-4">
                  {output.external.map((uri) => (
                    <li key={uri} className="wrap-anywhere">
                      <bdi>{uri}</bdi>
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 [&>a]:min-h-11">
            <div className="flex min-w-0 flex-1 basis-56 items-start gap-3">
              <FileArchive
                className="mt-1 size-5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p role="status" className="text-sm text-muted-foreground">
                  {m.ready}
                </p>
                <p className="font-medium wrap-anywhere">
                  <bdi>{output.zipName}</bdi>
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
                  {output.modelFiles.map((file) => (
                    <li
                      key={file}
                      className="rounded-md bg-muted px-2 py-1 wrap-anywhere"
                    >
                      <bdi>{file}</bdi>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <DocumentDownload
              file={output.zip}
              filename={output.zipName}
              label={m.downloadZip}
              focusOnReady
            />
          </div>
          <section className="grid min-w-0 gap-2">
            <h2 className="text-base font-semibold">{m.textures}</h2>
            {output.textures.length ? (
              <ul className="grid min-w-0 gap-2 sm:grid-cols-2">
                {output.textures.map((file) => (
                  <TextureRow
                    key={file.name}
                    file={file}
                    label={m.downloadTexture}
                  />
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{m.noTextures}</p>
            )}
          </section>
        </>
      )}
    </div>
  )
}
