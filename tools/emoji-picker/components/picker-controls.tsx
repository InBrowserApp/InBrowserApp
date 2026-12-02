import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronDown,
  Clock3,
  Flag,
  Hand,
  Lightbulb,
  PawPrint,
  Plane,
  Shapes,
  Smile,
  Trophy,
  Utensils,
} from "@workspace/ui/icons"

import { GROUPS, SKIN_MODIFIERS, type EmojiGroup } from "../core/emoji"

const CATEGORY_ICONS = {
  smileys: Smile,
  people: Hand,
  animals: PawPrint,
  food: Utensils,
  travel: Plane,
  activities: Trophy,
  objects: Lightbulb,
  symbols: Shapes,
  flags: Flag,
  recent: Clock3,
}
const CATEGORIES = [...GROUPS, "recent"] as const

type Category = EmojiGroup | "recent"

function EmojiCategories({
  label,
  labels,
  category,
  onChange,
}: Readonly<{
  label: string
  labels: Record<Category, string>
  category: Category | null
  onChange: (value: Category) => void
}>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid grid-cols-5 gap-1 border-b bg-muted/25 p-2 md:flex md:flex-col md:border-e md:border-b-0 md:p-3"
    >
      {CATEGORIES.map((value) => {
        const Icon = CATEGORY_ICONS[value]
        const pressed = value === category

        return (
          <Button
            key={value}
            type="button"
            variant="ghost"
            aria-label={labels[value]}
            aria-pressed={pressed}
            title={labels[value]}
            onClick={() => onChange(value)}
            className="h-11 min-w-0 cursor-pointer gap-2 px-1 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground md:h-auto md:min-h-9 md:justify-start md:px-2.5 md:py-1.5"
          >
            <Icon aria-hidden="true" className="size-4" />
            <span className="hidden text-start leading-tight whitespace-normal md:block">
              {labels[value]}
            </span>
          </Button>
        )
      })}
    </div>
  )
}

function SkinToneSelect({
  label,
  labels,
  tone,
  onChange,
}: Readonly<{
  label: string
  labels: readonly string[]
  tone: number
  onChange: (value: number) => void
}>) {
  return (
    <label className="relative flex h-11 shrink-0 items-center gap-2 rounded-lg border border-input px-2.5 text-sm font-medium focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/50 hover:bg-muted sm:px-3">
      <span aria-hidden="true" className="[font-family:emoji] text-lg">
        👋{SKIN_MODIFIERS[tone]}
      </span>
      <span aria-hidden="true" className="hidden sm:inline">
        {label}
      </span>
      <ChevronDown
        aria-hidden="true"
        className="size-4 text-muted-foreground"
      />
      <select
        aria-label={label}
        title={label}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
        value={tone}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {labels.map((name, index) => (
          <option
            key={name}
            value={index}
          >{`👋${SKIN_MODIFIERS[index]} ${name}`}</option>
        ))}
      </select>
    </label>
  )
}

export { EmojiCategories, SkinToneSelect }
export type { Category }
