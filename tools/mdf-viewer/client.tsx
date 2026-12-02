import { DiscError, openMdfImage } from "@workspace/disc-image"
import { DiscImageViewer } from "@workspace/ui/components/tool/disc-image-viewer"

import type english from "./messages/en.json"

export type Messages = typeof english

class MissingMdf extends Error {}
class MultipleImages extends Error {}

function isMdf(file: File) {
  return /\.mdf$/i.test(file.name)
}

async function loadFiles(files: File[]) {
  const images = files.filter(isMdf)
  if (images.length > 1 || files.length - images.length > 1)
    throw new MultipleImages()
  const [image] = images
  if (!image) throw new MissingMdf()
  const descriptor = files.find((file) => file !== image)
  return openMdfImage(image, descriptor)
}

function resumeSelection(current: File[], incoming: File[]) {
  const [file, ...remaining] = incoming
  if (!file || remaining.length) return incoming
  const complement = current.find((selected) => isMdf(selected) !== isMdf(file))
  return complement ? [complement, file] : incoming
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
      accept=".mdf,.mds"
      loadFiles={loadFiles}
      resumeSelection={resumeSelection}
      errorMessage={(error, selection) => {
        if (error instanceof MissingMdf)
          return { message: messages.missingMdf, addFiles: true }
        if (error instanceof MultipleImages)
          return { message: messages.ambiguousInput }
        if (error instanceof DiscError) {
          const addFiles = selection?.length === 1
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
