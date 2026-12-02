import { DiscError, prepareIszIso } from "@workspace/disc-image"
import { IsoConverter } from "@workspace/ui/components/tool/iso-converter"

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
    <IsoConverter
      messages={messages}
      lang={lang}
      accept=".isz"
      prepare={([file]) => prepareIszIso(file!)}
      errorMessage={(error) => {
        if (!(error instanceof DiscError))
          return { message: messages.operationFailed }
        const key =
          error.code === "unsupportedIsz" ? "unsupportedIsz" : "invalidImage"
        return { message: messages[key] }
      }}
    />
  )
}
