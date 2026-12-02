import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  ChevronDown,
  Download,
  Eraser,
  FlaskConical,
  Hand,
  Redo2,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"

import {
  bondOrders,
  elements,
  type Element,
  type Graph,
  type Order,
} from "./core/graph"
import { examples } from "./core/examples"
import type { Messages } from "./types"

export type Mode =
  | { type: "atom"; element: Element }
  | { type: "bond"; order: Order }
  | { type: "move" | "erase" }

type ToolbarProps = {
  messages: Messages
  mode: Mode
  selectMode: (mode: Mode) => void
  loadExample: (example: Graph) => void
  undo: () => void
  redo: () => void
  clear: () => void
  canUndo: boolean
  canRedo: boolean
  isEmpty: boolean
  download: (format: "svg" | "mol") => void
}

const modeClass =
  "h-10 min-w-10 aria-pressed:border-primary/45 aria-pressed:bg-primary/10 aria-pressed:text-foreground"

export function Toolbar({
  messages: m,
  mode,
  selectMode,
  loadExample,
  undo,
  redo,
  clear,
  canUndo,
  canRedo,
  isEmpty,
  download,
}: ToolbarProps) {
  const orders = [m.single, m.double, m.triple]
  return (
    <div className="grid gap-3 border-b bg-card p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          <Button
            size="icon-lg"
            variant="ghost"
            aria-label={m.undo}
            title={m.undo}
            disabled={!canUndo}
            onClick={undo}
          >
            <Undo2 aria-hidden="true" />
          </Button>
          <Button
            size="icon-lg"
            variant="ghost"
            aria-label={m.redo}
            title={m.redo}
            disabled={!canRedo}
            onClick={redo}
          >
            <Redo2 aria-hidden="true" />
          </Button>
          <Button
            size="icon-lg"
            variant="ghost"
            aria-label={m.clear}
            title={m.clear}
            disabled={isEmpty}
            onClick={clear}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="lg" variant="outline">
                <FlaskConical aria-hidden="true" />
                {m.examples}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => loadExample(examples.benzene)}>
                {m.benzene}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => loadExample(examples.ethanol)}>
                {m.ethanol}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="lg" disabled={isEmpty}>
                <Download aria-hidden="true" />
                {m.download}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => download("svg")}>
                {m.svg}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => download("mol")}>
                {m.mol}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
        <div
          role="group"
          aria-label={m.atoms}
          className="flex flex-col gap-1.5"
        >
          <span className="text-xs font-medium text-muted-foreground">
            {m.atoms}
          </span>
          <div className="flex flex-wrap gap-1" dir="ltr">
            {elements.map((element) => (
              <Button
                key={element}
                className={`${modeClass} font-mono`}
                variant="outline"
                aria-pressed={mode.type === "atom" && mode.element === element}
                onClick={() => selectMode({ type: "atom", element })}
              >
                {element}
              </Button>
            ))}
          </div>
        </div>
        <div
          role="group"
          aria-label={m.bonds}
          className="flex flex-col gap-1.5"
        >
          <span className="text-xs font-medium text-muted-foreground">
            {m.bonds}
          </span>
          <div className="flex gap-1" dir="ltr">
            {bondOrders.map((order) => (
              <Button
                key={order}
                className={modeClass}
                variant="outline"
                aria-label={orders[order - 1]}
                title={orders[order - 1]}
                aria-pressed={mode.type === "bond" && mode.order === order}
                onClick={() => selectMode({ type: "bond", order })}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  {Array.from({ length: order }, (_, index) => {
                    const y = 10 + (index - (order - 1) / 2) * 4.5
                    return <line key={index} x1="2" y1={y} x2="18" y2={y} />
                  })}
                </svg>
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          <Button
            className={modeClass}
            variant="outline"
            aria-pressed={mode.type === "move"}
            onClick={() => selectMode({ type: "move" })}
          >
            <Hand aria-hidden="true" />
            {m.move}
          </Button>
          <Button
            className={modeClass}
            variant="outline"
            aria-pressed={mode.type === "erase"}
            onClick={() => selectMode({ type: "erase" })}
          >
            <Eraser aria-hidden="true" />
            {m.erase}
          </Button>
        </div>
      </div>
    </div>
  )
}
