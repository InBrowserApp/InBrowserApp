import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { Merge, Split } from "@workspace/ui/icons"
import MergePanel from "./merge-panel"
import SplitPanel from "./split-panel"

import type english from "./messages/en.json"

export default function MidiMergerSplitter({
  messages,
  lang,
}: {
  messages: typeof english
  lang: string
}) {
  return (
    <Tabs
      defaultValue="merge"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="gap-3"
    >
      <TabsList className="min-h-10 w-full max-w-lg items-stretch group-data-[orientation=horizontal]/tabs:h-auto">
        <TabsTrigger
          value="merge"
          className="h-auto min-h-9 py-1.5 whitespace-normal"
        >
          <Merge aria-hidden="true" data-icon="inline-start" />
          {messages.merge}
        </TabsTrigger>
        <TabsTrigger
          value="split"
          className="h-auto min-h-9 py-1.5 whitespace-normal"
        >
          <Split aria-hidden="true" data-icon="inline-start" />
          {messages.split}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="merge"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <MergePanel messages={messages} lang={lang} />
      </TabsContent>
      <TabsContent
        value="split"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <SplitPanel messages={messages} />
      </TabsContent>
    </Tabs>
  )
}
