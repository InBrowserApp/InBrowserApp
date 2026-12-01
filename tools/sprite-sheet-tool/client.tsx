import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { LayoutGrid, Split } from "@workspace/ui/icons"
import type { Messages } from "./messages"
import { PackPanel } from "./pack"
import { SplitPanel } from "./split"

export default function SpriteSheetTool({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <Tabs
      defaultValue="pack"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="gap-4"
    >
      <TabsList className="w-full max-w-full gap-1 group-data-[orientation=horizontal]/tabs:h-auto sm:w-fit">
        <TabsTrigger
          value="pack"
          className="min-h-10 min-w-0 px-3 whitespace-normal sm:min-h-8 sm:flex-none sm:whitespace-nowrap"
        >
          <LayoutGrid aria-hidden="true" /> {m.pack}
        </TabsTrigger>
        <TabsTrigger
          value="split"
          className="min-h-10 min-w-0 px-3 whitespace-normal sm:min-h-8 sm:flex-none sm:whitespace-nowrap"
        >
          <Split aria-hidden="true" /> {m.split}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="pack"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <PackPanel messages={m} lang={lang} />
      </TabsContent>
      <TabsContent
        value="split"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <SplitPanel messages={m} lang={lang} />
      </TabsContent>
    </Tabs>
  )
}
