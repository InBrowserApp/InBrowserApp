import { useRef, useState, type CSSProperties } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/ui/popover"
import { Braces, ChevronDown, LayoutGrid } from "@workspace/ui/icons"

import type { Messages } from "./types"

const commonElements = ["H", "C", "N", "O"]
const periodicRows = [
  "H . . . . . . . . . . . . . . . . He",
  "Li Be . . . . . . . . . . B C N O F Ne",
  "Na Mg . . . . . . . . . . Al Si P S Cl Ar",
  "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr",
  "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe",
  "Cs Ba . Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn",
  "Fr Ra . Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og",
  ". . La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu",
  ". . Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr",
]
const elements = periodicRows.flatMap((row, period) =>
  row
    .split(" ")
    .flatMap((symbol, group) =>
      symbol === "." ? [] : [{ symbol, column: group + 1, row: period + 1 }]
    )
)

const quickArrows = [
  { label: "reactionArrow", symbol: "→", text: " -> " },
  { label: "equilibriumArrow", symbol: "⇌", text: " <=> " },
] as const

const templates: ReadonlyArray<{
  label: keyof Messages
  symbol: string
  text: string
  slot?: string
}> = [
  { label: "charge", symbol: "²⁺", text: "^{2+}", slot: "2+" },
  { label: "isotope", symbol: "¹⁴₆C", text: "^{14}_{6}C", slot: "14" },
  { label: "solid", symbol: "(s)", text: "(s)" },
  { label: "liquid", symbol: "(l)", text: "(l)" },
  { label: "gas", symbol: "(g)", text: "(g)" },
  { label: "aqueous", symbol: "(aq)", text: "(aq)" },
  { label: "hydrate", symbol: "·", text: " . " },
  { label: "reversibleArrow", symbol: "↔", text: " <-> " },
  {
    label: "arrowWithConditions",
    symbol: "⟶",
    text: " ->[\\Delta] ",
    slot: "\\Delta",
  },
  { label: "gasEvolution", symbol: "↑", text: " ^ " },
  { label: "precipitate", symbol: "↓", text: " v " },
]

export function NotationToolbar({
  messages,
  insert,
}: Readonly<{
  messages: Messages
  insert: (text: string, slot?: string) => void
}>) {
  const [elementsOpen, setElementsOpen] = useState(false)
  const inserted = useRef(false)

  function keepEditorFocus(event: Event) {
    if (inserted.current) {
      event.preventDefault()
      inserted.current = false
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
      <div className="flex gap-1">
        {commonElements.map((element) => (
          <Button
            key={element}
            type="button"
            variant="outline"
            size="icon-sm"
            className="size-9 font-mono"
            onClick={() => insert(element)}
          >
            {element}
          </Button>
        ))}
      </div>
      <div className="flex gap-1">
        {quickArrows.map(({ label, symbol, text }) => (
          <Button
            key={label}
            type="button"
            variant="outline"
            size="icon-sm"
            className="size-9 text-lg"
            aria-label={messages[label]}
            title={messages[label]}
            onClick={() => insert(text)}
          >
            {symbol}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1">
        <Popover open={elementsOpen} onOpenChange={setElementsOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-9"
            >
              <LayoutGrid data-icon="inline-start" aria-hidden="true" />
              {messages.elements}
              <ChevronDown data-icon="inline-end" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            aria-label={messages.elements}
            onCloseAutoFocus={keepEditorFocus}
            collisionPadding={12}
            className="max-h-[min(24rem,var(--radix-popover-content-available-height))] w-[min(39rem,calc(100vw-1.5rem))] overflow-y-auto p-2"
          >
            <div
              dir="ltr"
              className="grid grid-cols-8 gap-1 sm:grid-cols-[repeat(18,minmax(0,1fr))]"
            >
              {elements.map(({ symbol, row, column }) => (
                <Button
                  key={symbol}
                  type="button"
                  variant="outline"
                  size="sm"
                  style={
                    { "--period": row, "--group": column } as CSSProperties
                  }
                  className="min-h-9 px-0 font-mono sm:col-start-(--group) sm:row-start-(--period)"
                  onClick={() => {
                    inserted.current = true
                    insert(symbol)
                    setElementsOpen(false)
                  }}
                >
                  {symbol}
                </Button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-9"
            >
              <Braces data-icon="inline-start" aria-hidden="true" />
              {messages.notation}
              <ChevronDown data-icon="inline-end" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-max max-w-[calc(100vw-1.5rem)]"
            onCloseAutoFocus={keepEditorFocus}
          >
            {templates.map(({ label, symbol, text, slot }) => (
              <DropdownMenuItem
                key={label}
                className="min-h-8"
                onSelect={() => {
                  inserted.current = true
                  insert(text, slot)
                }}
              >
                <span
                  dir="ltr"
                  aria-hidden="true"
                  className="w-9 shrink-0 text-center font-mono"
                >
                  {symbol}
                </span>
                {messages[label]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
