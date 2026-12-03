import { useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Download, File, FolderInput, Plus, Undo2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type English from "./messages/en.json"
import {
  blankShot,
  exportShots,
  hasShotDetails,
  importShots,
  initialShots,
  moveShot,
  textFields,
} from "./shot-list"
import type { Shot } from "./shot-list"
import { ShotPrintButton } from "./shot-print-button"
import { columns, ShotRow } from "./shot-row"
import { useShots } from "./use-shots"

const filters = ["all", "toShoot", "captured"] as const
type Filter = (typeof filters)[number]

export default function ShotListEditor({
  lang,
  messages: m,
}: {
  lang: string
  messages: Omit<typeof English, "article">
}) {
  const { shots, ready, storageError, change, getShots } = useShots()
  const [filter, setFilter] = useState<Filter>("all")
  const [focusId, setFocusId] = useState<string | null>(null)
  const [removed, setRemoved] = useState<{ shot: Shot; index: number } | null>(
    null
  )
  const [csvError, setCsvError] = useState(false)
  const [importing, setImporting] = useState(false)
  const picker = useRef<HTMLInputElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const activeFilter = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const numbers = new Intl.NumberFormat(lang, { useGrouping: false })
  const dir = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const captured = shots.filter((shot) => shot.captured).length
  const visible = shots
    .map((shot, index) => ({ shot, index }))
    .filter(
      ({ shot }) =>
        filter === "all" || shot.captured === (filter === "captured")
    )

  function addShot() {
    const shot = blankShot(crypto.randomUUID())
    if (filter === "captured") setFilter("all")
    setFocusId(shot.id)
    change((previous) => [...previous, shot])
  }

  function editShot(id: string, patch: Partial<Omit<Shot, "id">>) {
    change((previous) =>
      previous.map((shot) => (shot.id === id ? { ...shot, ...patch } : shot))
    )
  }

  function captureShot(id: string, value: boolean) {
    if (filter !== "all" && list.current) {
      const switches = Array.from(
        list.current.querySelectorAll<HTMLButtonElement>("[data-capture]")
      )
      const index = switches.findIndex(
        (checkbox) => checkbox.dataset.capture === id
      )
      if (switches[index] === document.activeElement) {
        const next =
          switches[index + 1] ?? switches[index - 1] ?? activeFilter.current
        next?.focus()
      }
    }
    editShot(id, { captured: value })
  }

  function removeShot(shot: Shot, index: number) {
    setRemoved({ shot, index })
    setFocusId(null)
    change((previous) => previous.filter((entry) => entry.id !== shot.id))
    addButton.current?.focus()
  }

  function undoRemoval() {
    if (!removed) return
    const { index, shot } = removed
    change((previous) => {
      const restored = previous.slice()
      restored.splice(index, 0, shot)
      return restored
    })
    setRemoved(null)
    addButton.current?.focus()
  }

  function replaceShots(next: Shot[]) {
    setFilter("all")
    setFocusId(null)
    setRemoved(null)
    setCsvError(false)
    change(() => next)
  }

  function confirmReplacement(message: string) {
    return !getShots().some(hasShotDetails) || window.confirm(message)
  }

  async function openCsv(file: File) {
    setImporting(true)
    setCsvError(false)
    try {
      const next = importShots(
        new Uint8Array(await file.arrayBuffer()),
        file.name
      )
      if (!confirmReplacement(m.replaceList)) return
      replaceShots(next.map((shot) => ({ ...shot, id: crypto.randomUUID() })))
    } catch {
      setCsvError(true)
    } finally {
      setImporting(false)
    }
  }

  function startNewList() {
    if (confirmReplacement(m.clearList)) replaceShots(initialShots)
  }

  return (
    <div className="grid min-w-0 gap-3">
      <div className="grid gap-3 rounded-xl border bg-card p-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Button
            ref={addButton}
            type="button"
            disabled={!ready}
            className="h-auto min-h-10 whitespace-normal"
            onClick={addShot}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            {m.add}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!ready}
            aria-disabled={importing}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              if (!importing) picker.current?.click()
            }}
          >
            <FolderInput data-icon="inline-start" aria-hidden="true" />
            {m.importCsv}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!ready}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() =>
              downloadBlob(
                new Blob([exportShots(shots)], {
                  type: "text/csv;charset=utf-8",
                }),
                "shot-list.csv"
              )
            }
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.exportCsv}
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={!ready}
            className="h-auto min-h-10 whitespace-normal sm:ms-auto"
            onClick={startNewList}
          >
            <File data-icon="inline-start" aria-hidden="true" />
            {m.newList}
          </Button>
          <input
            ref={picker}
            type="file"
            hidden
            accept=".csv,text/csv"
            aria-label={m.importCsv}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void openCsv(file)
            }}
          />
        </div>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t pt-3">
          <div
            role="group"
            aria-label={m.filter}
            className="flex min-w-0 flex-wrap items-center gap-1"
          >
            {filters.map((option) => (
              <Button
                key={option}
                ref={option === filter ? activeFilter : undefined}
                type="button"
                variant={option === filter ? "secondary" : "ghost"}
                size="sm"
                disabled={!ready}
                aria-pressed={option === filter}
                className="h-auto min-h-8 whitespace-normal"
                onClick={() => setFilter(option)}
              >
                {m[option]}
              </Button>
            ))}
          </div>
          <ShotPrintButton
            title={m[filter]}
            rows={visible.filter(({ shot }) => hasShotDetails(shot))}
            disabled={!ready || importing}
            messages={m}
          />
          <p
            role="status"
            className="text-sm text-muted-foreground tabular-nums"
          >
            {m.progress
              .replace("{captured}", numbers.format(captured))
              .replace("{total}", numbers.format(shots.length))}
          </p>
        </div>
        {csvError && (
          <p role="alert" className="text-sm text-destructive">
            {m.csvError}
          </p>
        )}
        {storageError && (
          <p role="alert" className="text-sm text-destructive">
            {m.storageError}
          </p>
        )}
      </div>

      {removed && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 px-3 py-1">
          <p role="status" className="text-sm">
            {m.removed.replace("{number}", numbers.format(removed.index + 1))}
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={undoRemoval}>
            <Undo2 data-icon="inline-start" aria-hidden="true" />
            {m.undo}
          </Button>
        </div>
      )}

      {visible.length ? (
        <div className="grid gap-2">
          <div
            aria-hidden="true"
            className={`hidden items-end px-3 text-xs font-semibold text-muted-foreground min-[900px]:grid min-[900px]:gap-3 ${columns}`}
          >
            {textFields.map((field) => (
              <span key={field} className="min-w-0 wrap-anywhere">
                {m[field]}
              </span>
            ))}
            <span className="min-w-0 text-center wrap-anywhere">
              {m.captured}
            </span>
          </div>
          <ol ref={list} className="grid min-w-0 gap-2">
            {visible.map(({ shot, index }, visibleIndex) => (
              <ShotRow
                key={shot.id}
                shot={shot}
                number={numbers.format(index + 1)}
                messages={m}
                ready={ready}
                dir={dir}
                onFocusRequested={
                  focusId === shot.id ? () => setFocusId(null) : undefined
                }
                canMoveEarlier={visibleIndex > 0}
                canMoveLater={visibleIndex < visible.length - 1}
                onChange={(patch) => editShot(shot.id, patch)}
                onCapture={(value) => captureShot(shot.id, value)}
                onMove={(direction) =>
                  change((previous) =>
                    moveShot(previous, shot.id, direction, filter !== "all")
                  )
                }
                onRemove={() => removeShot(shot, index)}
              />
            ))}
          </ol>
        </div>
      ) : (
        <p
          role="status"
          className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground"
        >
          {shots.length ? m.emptyFiltered : m.empty}
        </p>
      )}
    </div>
  )
}
