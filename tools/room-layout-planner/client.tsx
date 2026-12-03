import { useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Check,
  ChevronDown,
  Download,
  Ruler,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  Dimensions,
  DoorFields,
  Field,
  Position,
  selectClass,
} from "./editor-fields"
import {
  exampleDoor,
  exampleFurniture,
  exampleRoom,
  exampleWalkway,
  fitDoor,
  furniture,
  layoutIssues,
  presets,
} from "./model"
import { FloorPlan } from "./plan"
import { FurnitureFields } from "./furniture-fields"
import { lengthFormatter } from "./units"
import type { ReactNode } from "react"
import type { Furniture, Issue, Point, Preset, Rectangle, Size } from "./model"
import type { Messages } from "./types"
import type { Unit } from "./units"

function issueLabel(
  issue: Issue,
  messages: Messages,
  name: (item: Furniture) => string
) {
  if (issue.kind === "overlap") {
    const names = { first: name(issue.item), second: name(issue.other) }
    return messages.overlap.replace(
      /\{(first|second)\}/g,
      (_, key: keyof typeof names) => names[key]
    )
  }
  if (issue.kind === "walkwayOutside") {
    return messages.outside.replace("{name}", () => messages.walkway)
  }
  return messages[issue.kind].replace("{name}", () => name(issue.item))
}

function Details({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group border-t last:rounded-b-xl">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          className="size-4 shrink-0 text-muted-foreground group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  )
}

export default function RoomLayoutPlanner({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [unit, setUnit] = useState<Unit>("cm")
  const [room, setRoom] = useState(exampleRoom)
  const [door, setDoor] = useState(exampleDoor)
  const [doorVisible, showDoor] = useState(true)
  const [walkway, setWalkway] = useState(exampleWalkway)
  const [walkwayVisible, showWalkway] = useState(true)
  const [items, setItems] = useState(exampleFurniture)
  const [preset, setPreset] = useState<Preset>("sofa")
  const [selected, setSelected] = useState<number | null>(null)
  const nextId = useRef(4)
  const svg = useRef<SVGSVGElement>(null)

  const shownDoor = doorVisible ? door : null
  const shownWalkway = walkwayVisible ? walkway : null
  const issues = layoutIssues(room, items, shownDoor, shownWalkway)
  const conflicts = new Set<number>()
  for (const issue of issues) {
    if ("item" in issue) conflicts.add(issue.item.id)
    if (issue.kind === "overlap") conflicts.add(issue.other.id)
  }
  const blockedWalkway = issues.some(
    (issue) =>
      issue.kind === "walkwayBlocked" || issue.kind === "walkwayOutside"
  )
  const active = items.find((item) => item.id === selected)
  const format = lengthFormatter(lang, unit)

  function name(item: Furniture) {
    return item.name?.trim() || m[item.preset]
  }

  function updateRoom(patch: Partial<Size>) {
    const next = { ...room, ...patch }
    setRoom(next)
    setDoor((current) => fitDoor(next, current))
  }

  function updateItem(id: number, patch: Partial<Furniture>) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  function move(target: number | "walkway", point: Point) {
    if (target === "walkway") {
      setWalkway((current) => ({ ...current, ...point }))
    } else {
      updateItem(target, point)
    }
  }

  function addItem() {
    const [width, depth] = presets[preset]
    const item = furniture(
      nextId.current++,
      preset,
      Math.max(0, Math.round((room.width - width) / 2)),
      Math.max(0, Math.round((room.depth - depth) / 2))
    )
    setItems((current) => [...current, item])
    setSelected(item.id)
  }

  function removeItem(id: number) {
    const index = items.findIndex((item) => item.id === id)
    const remaining = items.filter((item) => item.id !== id)
    setItems(remaining)
    setSelected(remaining[Math.min(index, remaining.length - 1)]?.id ?? null)
  }

  function download() {
    if (!svg.current) return
    const graphic = svg.current.cloneNode(true) as SVGSVGElement
    graphic.removeAttribute("class")
    graphic.setAttribute("lang", lang)
    const source = new XMLSerializer().serializeToString(graphic)
    downloadBlob(
      new Blob([source], { type: "image/svg+xml" }),
      "room-layout.svg"
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,19rem)] lg:items-start">
      <section className="min-w-0 overflow-hidden rounded-xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <h2 className="font-semibold">{m.plan}</h2>
            <p className="text-sm text-muted-foreground">{m.planHint}</p>
          </div>
          <Button type="button" onClick={download}>
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        </div>
        <div className="border-y bg-[#f5f7fa]">
          <FloorPlan
            svg={svg}
            title={m.plan}
            room={room}
            door={shownDoor}
            walkway={shownWalkway}
            items={items}
            selected={selected}
            conflicts={conflicts}
            blockedWalkway={blockedWalkway}
            name={name}
            format={format}
            onSelect={setSelected}
            onMove={move}
          />
        </div>
        <div className="min-w-0 p-4" role="status">
          <h3 className="mb-2 text-sm font-semibold">{m.checks}</h3>
          {issues.length ? (
            <ul className="grid gap-1.5 text-sm">
              {issues.map((issue) => {
                const key =
                  "item" in issue
                    ? `${issue.kind}-${issue.item.id}`
                    : issue.kind
                return (
                  <li
                    key={
                      issue.kind === "overlap"
                        ? `${key}-${issue.other.id}`
                        : key
                    }
                    className="flex items-start gap-2 wrap-anywhere"
                  >
                    <TriangleAlert
                      className="mt-0.5 size-4 shrink-0 text-destructive"
                      aria-hidden="true"
                    />
                    {issueLabel(issue, m, name)}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {m.clear}
            </p>
          )}
        </div>
      </section>

      <aside className="grid min-w-0 gap-4">
        <section className="rounded-xl border bg-card">
          <div className="grid gap-3 p-4">
            <h2 className="flex items-center gap-2 font-semibold">
              <Ruler className="size-4 shrink-0" aria-hidden="true" />
              {m.room}
            </h2>
            <Field label={m.units}>
              <select
                className={selectClass}
                value={unit}
                onChange={(event) => setUnit(event.currentTarget.value as Unit)}
              >
                <option value="cm">{m.metric}</option>
                <option value="in">{m.imperial}</option>
              </select>
            </Field>
            <Dimensions
              size={room}
              unit={unit}
              onChange={updateRoom}
              messages={m}
            />
          </div>
          <Details label={m.door}>
            <DoorFields
              room={room}
              door={door}
              visible={doorVisible}
              setVisible={showDoor}
              onChange={setDoor}
              unit={unit}
              messages={m}
            />
          </Details>
          <Details label={m.walkway}>
            <div className="grid gap-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={walkwayVisible}
                  onChange={(event) => showWalkway(event.currentTarget.checked)}
                />
                {m.showWalkway}
              </label>
              {walkwayVisible && (
                <>
                  <p className="text-xs text-muted-foreground">
                    {m.walkwayHint}
                  </p>
                  <Dimensions
                    size={walkway}
                    unit={unit}
                    onChange={(patch) =>
                      setWalkway((current) => ({ ...current, ...patch }))
                    }
                    messages={m}
                  />
                  <Position
                    rectangle={walkway}
                    unit={unit}
                    onChange={(patch: Partial<Rectangle>) =>
                      setWalkway((current) => ({ ...current, ...patch }))
                    }
                    messages={m}
                  />
                </>
              )}
            </div>
          </Details>
        </section>

        <FurnitureFields
          messages={m}
          items={items}
          selected={selected}
          active={active}
          name={name}
          format={format}
          preset={preset}
          setPreset={setPreset}
          addItem={addItem}
          select={setSelected}
          updateItem={updateItem}
          removeItem={removeItem}
          unit={unit}
        />
      </aside>
    </div>
  )
}
