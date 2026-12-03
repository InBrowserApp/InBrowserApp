import { DiscError, openFloppyImage } from "@workspace/disc-image"
import { DiscImageViewer } from "@workspace/ui/components/tool/disc-image-viewer"
import { Save } from "@workspace/ui/icons"

import type english from "./messages/en.json"

export type Messages = typeof english

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <DiscImageViewer
      messages={messages}
      lang={lang}
      accept=".img,.ima"
      icon={Save}
      loadFiles={([file]) => openFloppyImage(file!)}
      errorMessage={(error) => ({
        message:
          error instanceof DiscError && error.code === "unsupportedFilesystem"
            ? messages.unsupportedFilesystem
            : messages.invalidImage,
      })}
    />
  )
}
