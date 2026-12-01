import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { Lock, LockOpen } from "@workspace/ui/icons"

import { AgePanel } from "./age-panel"
import type { AgeMessages } from "./messages"

export default function AgeFileEncryption({
  lang,
  messages,
}: Readonly<{ lang: string; messages: AgeMessages }>) {
  return (
    <Tabs
      defaultValue="encrypt"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="gap-4"
    >
      <TabsList className="group-data-[orientation=horizontal]/tabs:h-11 sm:group-data-[orientation=horizontal]/tabs:h-9">
        <TabsTrigger value="encrypt" className="px-3">
          <Lock aria-hidden="true" />
          {messages.encryptTab}
        </TabsTrigger>
        <TabsTrigger value="decrypt" className="px-3">
          <LockOpen aria-hidden="true" />
          {messages.decryptTab}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="encrypt">
        <AgePanel mode="encrypt" lang={lang} messages={messages} />
      </TabsContent>
      <TabsContent value="decrypt">
        <AgePanel mode="decrypt" lang={lang} messages={messages} />
      </TabsContent>
    </Tabs>
  )
}
