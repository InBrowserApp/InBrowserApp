import { TacticsEditor } from "@workspace/ui/components/tool/tactics-editor"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { FULL_COURT, FULL_EXAMPLE, HALF_COURT, HALF_EXAMPLE } from "./court"
import type { Messages } from "./messages"

export default function BasketballTacticsBoard({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <Tabs
      defaultValue="half"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="gap-3"
    >
      <TabsList
        aria-label={m.view}
        className="mx-auto max-w-full group-data-[orientation=horizontal]/tabs:h-auto"
      >
        <TabsTrigger
          value="half"
          className="min-h-9 min-w-0 px-3 whitespace-normal sm:flex-none sm:whitespace-nowrap"
        >
          {m.half}
        </TabsTrigger>
        <TabsTrigger
          value="full"
          className="min-h-9 min-w-0 px-3 whitespace-normal sm:flex-none sm:whitespace-nowrap"
        >
          {m.full}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="half"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <TacticsEditor
          messages={m}
          surface={HALF_COURT}
          initial={HALF_EXAMPLE}
          filename="basketball-half-court.png"
          className="max-w-3xl"
        />
      </TabsContent>
      <TabsContent
        value="full"
        forceMount
        className="data-[state=inactive]:hidden"
      >
        <TacticsEditor
          messages={m}
          surface={FULL_COURT}
          initial={FULL_EXAMPLE}
          filename="basketball-full-court.png"
        />
      </TabsContent>
    </Tabs>
  )
}
