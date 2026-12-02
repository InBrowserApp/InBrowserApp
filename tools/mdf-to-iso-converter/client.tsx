import {
  DiscError,
  IncompatibleMdfTrack,
  MissingMdfFile,
  MultipleMdfImages,
  prepareMdfIso,
  resumeMdfSelection,
  selectMdfFiles,
} from "@workspace/disc-image"
import { IsoConverter } from "@workspace/ui/components/tool/iso-converter"

import type english from "./messages/en.json"

export type Messages = typeof english

async function prepare(files: File[]) {
  const { image, descriptor } = selectMdfFiles(files)
  return prepareMdfIso(image, descriptor)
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
      accept=".mdf,.mds"
      prepare={prepare}
      resumeSelection={resumeMdfSelection}
      errorMessage={(error, files) => {
        if (error instanceof MissingMdfFile)
          return { message: messages.missingMdf, addFiles: true }
        if (error instanceof MultipleMdfImages)
          return { message: messages.ambiguousInput }
        if (
          error instanceof IncompatibleMdfTrack ||
          error instanceof DiscError
        ) {
          const addFiles = files.length === 1
          return {
            message: addFiles
              ? messages.invalidImage
              : messages.incompatibleTrack,
            addFiles,
          }
        }
        return { message: messages.operationFailed }
      }}
    />
  )
}
