import { DiscError, MissingCueFiles, openCueImage } from "@workspace/disc-image"
import { DiscImageViewer } from "@workspace/ui/components/tool/disc-image-viewer"

import type english from "./messages/en.json"

export type Messages = typeof english

class MultipleImages extends Error {}

function isCue(file: File) {
  return /\.cue$/i.test(file.name)
}

async function loadFiles(files: File[]) {
  const descriptors = files.filter(isCue)
  if (descriptors.length > 1 || (!descriptors.length && files.length > 1)) {
    throw new MultipleImages()
  }
  const [cue] = descriptors
  return openCueImage(
    files.filter((file) => file !== cue),
    cue
  )
}

function resumeSelection(current: File[], incoming: File[]) {
  if (!current.some(isCue)) {
    return incoming.length === 1 && incoming.some(isCue)
      ? [...current, ...incoming]
      : incoming
  }
  if (incoming.some(isCue)) return incoming
  const files = new Map(
    [...current, ...incoming].map((file) => [
      file.name.normalize("NFC").toLowerCase(),
      file,
    ])
  )
  return [...files.values()]
}

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <DiscImageViewer
      messages={{ ...messages, chooseFile: messages.chooseFiles }}
      lang={lang}
      accept=".bin,.cue"
      loadFiles={loadFiles}
      resumeSelection={resumeSelection}
      errorMessage={(error, selection) => {
        if (error instanceof MissingCueFiles) {
          const names = new Intl.ListFormat(lang, { style: "short" }).format(
            error.filenames.map((name) => `\u2068${name}\u2069`)
          )
          return { message: `${messages.missingBin} ${names}`, addFiles: true }
        }
        if (error instanceof MultipleImages)
          return { message: messages.ambiguousInput }
        if (error instanceof DiscError) {
          const addFiles = selection?.length === 1 && !isCue(selection[0]!)
          return {
            message:
              !addFiles && error.code === "unsupportedFilesystem"
                ? messages.unsupportedFilesystem
                : messages.invalidImage,
            addFiles,
          }
        }
        return { message: messages.operationFailed }
      }}
    />
  )
}
