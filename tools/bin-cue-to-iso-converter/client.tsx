import {
  DiscError,
  isCueFile,
  listCueFilenames,
  MissingCueFiles,
  MultipleCueImages,
  prepareCueIso,
  resumeCueSelection,
  selectCueFiles,
} from "@workspace/disc-image"
import { IsoConverter } from "@workspace/ui/components/tool/iso-converter"

import type english from "./messages/en.json"

export type Messages = typeof english

function prepare(files: File[]) {
  const { bins, cue } = selectCueFiles(files)
  return prepareCueIso(bins, cue)
}

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <IsoConverter
      messages={{ ...messages, chooseFile: messages.chooseFiles }}
      lang={lang}
      accept=".bin,.cue"
      prepare={prepare}
      resumeSelection={resumeCueSelection}
      errorMessage={(error, files) => {
        if (error instanceof MissingCueFiles) {
          const names = listCueFilenames(error.filenames, lang)
          return { message: `${messages.missingBin} ${names}`, addFiles: true }
        }
        if (error instanceof MultipleCueImages)
          return { message: messages.ambiguousInput }
        if (error instanceof DiscError) {
          const addFiles = files.length === 1 && !isCueFile(files[0]!)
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
