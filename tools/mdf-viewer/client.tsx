import {
  DiscError,
  MissingMdfFile,
  MultipleMdfImages,
  openMdfImage,
  selectMdfFiles,
  resumeMdfSelection,
} from "@workspace/disc-image"
import { DiscImageViewer } from "@workspace/ui/components/tool/disc-image-viewer"

import type english from "./messages/en.json"

export type Messages = typeof english

async function loadFiles(files: File[]) {
  const { image, descriptor } = selectMdfFiles(files)
  return openMdfImage(image, descriptor)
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
      resumeSelection={resumeMdfSelection}
      errorMessage={(error, selection) => {
        if (error instanceof MissingMdfFile)
          return { message: messages.missingMdf, addFiles: true }
        if (error instanceof MultipleMdfImages)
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
