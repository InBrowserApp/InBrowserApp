import { TacticsEditor } from "@workspace/ui/components/tool/tactics-editor"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { FULL_COURT, FULL_EXAMPLE, HALF_COURT, HALF_EXAMPLE } from "./court"
import type { Messages } from "./messages"

const COURT_VIEWS = [
  {
    name: "half",
    surface: HALF_COURT,
    initial: HALF_EXAMPLE,
    className: "max-w-3xl",
  },
  { name: "full", surface: FULL_COURT, initial: FULL_EXAMPLE },
] as const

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
      <TabsList aria-label={m.view} className="mx-auto min-h-10 max-w-full">
        {COURT_VIEWS.map(({ name }) => (
          <TabsTrigger key={name} value={name} className="h-9 flex-none px-3">
            {m[name]}
          </TabsTrigger>
        ))}
      </TabsList>
      {COURT_VIEWS.map(({ name, ...editor }) => (
        <TabsContent
          key={name}
          value={name}
          forceMount
          className="data-[state=inactive]:hidden"
        >
          <TacticsEditor
            {...editor}
            messages={m}
            filename={`basketball-${name}-court.png`}
          />
        </TabsContent>
      ))}
    </Tabs>
  )
}
