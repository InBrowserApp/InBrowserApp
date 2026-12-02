import {
  DiscError,
  MissingCueFiles,
  MultipleCueImages,
  openCueImage,
  isCueFile,
  listCueFilenames,
  resumeCueSelection,
  selectCueFiles,
} from "@workspace/disc-image"
import { DiscImageViewer } from "@workspace/ui/components/tool/disc-image-viewer"

import type english from "./messages/en.json"

export type Messages = typeof english

async function loadFiles(files: File[]) {
  const { bins, cue } = selectCueFiles(files)
  return openCueImage(bins, cue)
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
      resumeSelection={resumeCueSelection}
      errorMessage={(error, selection) => {
        if (error instanceof MissingCueFiles) {
          const names = listCueFilenames(error.filenames, lang)
          return { message: `${messages.missingBin} ${names}`, addFiles: true }
        }
        if (error instanceof MultipleCueImages)
          return { message: messages.ambiguousInput }
        if (error instanceof DiscError) {
          const addFiles = selection?.length === 1 && !isCueFile(selection[0]!)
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
