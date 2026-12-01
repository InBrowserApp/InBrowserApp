import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { Merge, Split } from "@workspace/ui/icons"

import { JoinPanel } from "./join-panel"
import { SplitPanel } from "./split-panel"
import type { PanelProps } from "./messages"

export default function FileSplitterJoiner({ lang, messages }: PanelProps) {
  return (
    <Tabs
      defaultValue="split"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="gap-4"
    >
      <TabsList className="group-data-[orientation=horizontal]/tabs:h-11 sm:group-data-[orientation=horizontal]/tabs:h-9">
        <TabsTrigger value="split" className="px-3">
          <Split aria-hidden="true" />
          {messages.split}
        </TabsTrigger>
        <TabsTrigger value="join" className="px-3">
          <Merge aria-hidden="true" />
          {messages.join}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="split"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <SplitPanel lang={lang} messages={messages} />
      </TabsContent>
      <TabsContent
        value="join"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <JoinPanel lang={lang} messages={messages} />
      </TabsContent>
    </Tabs>
  )
}
