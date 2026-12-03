import type { RefObject } from "react"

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
  FlaskConical,
  Maximize2,
  Minimize2,
  Redo2,
  Undo2,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { examples } from "./core/scene"
import type Messages from "./messages/en.json"

type Preset = keyof typeof examples
const presets = Object.keys(examples) as Preset[]

export function Toolbar({
  messages: m,
  canUndo,
  canRedo,
  canDownload,
  expanded,
  menuContainer,
  fullscreenButton,
  onFullscreen,
  onUndo,
  onRedo,
  onDownload,
  onLoad,
}: {
  messages: typeof Messages
  canUndo: boolean
  canRedo: boolean
  canDownload: boolean
  expanded: boolean
  menuContainer: HTMLDivElement | undefined
  fullscreenButton: RefObject<HTMLButtonElement | null>
  onFullscreen: () => Promise<void>
  onUndo: () => void
  onRedo: () => void
  onDownload: (format: "png" | "svg") => Promise<void>
  onLoad: (key: Preset) => void
}) {
  const label = expanded ? m.exitFullscreen : m.fullscreen
  const FullscreenIcon = expanded ? Minimize2 : Maximize2
  const historyActions = [
    { key: "undo", Icon: Undo2, enabled: canUndo, run: onUndo },
    { key: "redo", Icon: Redo2, enabled: canRedo, run: onRedo },
  ] as const

  return (
    <div
      className={cn(
        "flex shrink-0 flex-wrap items-center justify-between gap-2 border-b bg-background px-3 py-2.5 sm:px-4",
        expanded && "sticky top-0 z-10"
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" size="lg">
              <FlaskConical aria-hidden="true" data-icon="inline-start" />
              {m.examples}
              <ChevronDown aria-hidden="true" data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" portalContainer={menuContainer}>
            {presets.map((key) => (
              <DropdownMenuItem key={key} onSelect={() => onLoad(key)}>
                {m[key]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {historyActions.map(({ key, Icon, enabled, run }) => (
          <Button
            key={key}
            type="button"
            variant="ghost"
            size="icon-lg"
            title={m[key]}
            aria-label={m[key]}
            disabled={!enabled}
            onClick={run}
          >
            <Icon className="rtl:-scale-x-100" aria-hidden="true" />
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          ref={fullscreenButton}
          type="button"
          variant="outline"
          size="lg"
          title={label}
          aria-label={label}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true })
            void onFullscreen()
          }}
        >
          <FullscreenIcon aria-hidden="true" />
          <span className="hidden sm:inline">{label}</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" size="lg" disabled={!canDownload}>
              <Download aria-hidden="true" data-icon="inline-start" />
              {m.download}
              <ChevronDown aria-hidden="true" data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" portalContainer={menuContainer}>
            <DropdownMenuItem onSelect={() => void onDownload("png")}>
              {m.downloadPng}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => void onDownload("svg")}>
              {m.downloadSvg}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
