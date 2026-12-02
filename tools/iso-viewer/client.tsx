import { DiscError, openDiscImage } from "@workspace/disc-image"
import { DiscImageViewer } from "@workspace/ui/components/tool/disc-image-viewer"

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
      accept=".iso,.isz"
      loadFiles={([file]) => openDiscImage(file!)}
      errorMessage={(error) => ({
        message:
          error instanceof DiscError
            ? messages[error.code]
            : messages.operationFailed,
      })}
    />
  )
}
