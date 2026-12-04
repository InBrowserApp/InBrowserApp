import { useEffect, useId, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  ChevronDown,
  ChevronRight,
  Folder,
  Hash,
  Link2,
  Table2,
} from "@workspace/ui/icons"
import { ObjectPanel } from "./object-panel"
import { createReader } from "./reader"
import type { Reader } from "./reader"
import type { Entry, Messages, ObjectInfo } from "./types"

type Nodes = Record<string, ObjectInfo | "loading" | "error" | undefined>

function TreeEntry({
  entry,
  nodes,
  selected,
  expanded,
  onSelect,
  onToggle,
  messages: m,
}: {
  entry: Entry
  nodes: Nodes
  selected: string
  expanded: Set<string>
  onSelect: (entry: Entry) => void
  onToggle: (path: string) => void
  messages: Messages
}) {
  const isGroup = entry.kind === "group"
  const open = expanded.has(entry.path)
  const name = entry.path === "/" ? m.root : entry.name
  const Icon = isGroup
    ? Folder
    : entry.kind === "dataset"
      ? Table2
      : entry.kind === "datatype"
        ? Hash
        : Link2
  const info = nodes[entry.path]
  return (
    <li className="min-w-0">
      <div
        className="flex min-w-0 items-center gap-0.5 rounded-md data-[selected=true]:bg-accent"
        data-selected={selected === entry.path || undefined}
      >
        {isGroup ? (
          <button
            type="button"
            aria-label={(open ? m.collapseGroup : m.expandGroup).replace(
              "{group}",
              name
            )}
            aria-expanded={open}
            onClick={() => onToggle(entry.path)}
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted focus-visible:outline-ring"
          >
            {open ? (
              <ChevronDown size={15} aria-hidden="true" />
            ) : (
              <ChevronRight
                size={15}
                className="rtl:rotate-180"
                aria-hidden="true"
              />
            )}
          </button>
        ) : (
          <span className="size-7 shrink-0" />
        )}
        <button
          type="button"
          aria-current={selected === entry.path ? "true" : undefined}
          title={entry.path}
          onClick={() => onSelect(entry)}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-md py-1.5 pe-2 text-start text-sm hover:bg-muted focus-visible:outline-ring"
        >
          <Icon
            size={15}
            className="shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <bdi className="block min-w-0 truncate">{name}</bdi>
        </button>
      </div>
      {isGroup && open && (
        <ul className="ms-2 border-s ps-1">
          {typeof info === "object" && info.children.length === 0 ? (
            <li className="p-2 text-xs text-muted-foreground">
              {m.emptyGroup}
            </li>
          ) : typeof info === "object" ? (
            info.children.map((child) => (
              <TreeEntry
                key={child.path}
                entry={child}
                nodes={nodes}
                selected={selected}
                expanded={expanded}
                onSelect={onSelect}
                onToggle={onToggle}
                messages={m}
              />
            ))
          ) : info === "error" ? (
            <li className="p-2 text-xs text-destructive">{m.readError}</li>
          ) : (
            <li className="p-2">
              <Spinner aria-label={m.reading} />
            </li>
          )}
        </ul>
      )}
    </li>
  )
}

export default function Viewer({
  file,
  lang,
  messages: m,
  loading,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  loading: ReactNode
  onReady: (file: File) => void
}) {
  const [reader, setReader] = useState<Reader>()
  const [nodes, setNodes] = useState<Nodes>({})
  const [selected, setSelected] = useState("/")
  const [expanded, setExpanded] = useState(() => new Set(["/"]))
  const [treeOpen, setTreeOpen] = useState(true)
  const treeId = useId()
  const contentsToggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let live = true
    let connection: Reader | undefined
    try {
      connection = createReader()
      void connection
        .open(file)
        .then((root) => {
          if (!live) return
          setNodes({ "/": root })
          setReader(connection)
          onReady(file)
        })
        .catch(() => {
          if (live) setNodes({ "/": "error" })
          connection?.dispose()
        })
    } catch {
      setNodes({ "/": "error" })
    }
    return () => {
      live = false
      connection?.dispose()
    }
  }, [file, onReady])

  function loadNode(path: string) {
    if (!reader || (nodes[path] && nodes[path] !== "error")) return
    setNodes((current) => ({ ...current, [path]: "loading" }))
    void reader
      .inspect(path)
      .then((node) => {
        setNodes((current) => ({ ...current, [path]: node }))
      })
      .catch(() => {
        setNodes((current) => ({ ...current, [path]: "error" }))
      })
  }

  function selectEntry(entry: Entry) {
    setSelected(entry.path)
    loadNode(entry.path)
    if (entry.kind === "group")
      setExpanded((current) => new Set(current).add(entry.path))
    if (entry.kind === "dataset" && contentsToggle.current?.offsetWidth) {
      contentsToggle.current.focus({ preventScroll: true })
      setTreeOpen(false)
    }
  }

  function toggleGroup(path: string) {
    if (!expanded.has(path)) loadNode(path)
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  const root = nodes["/"]
  if (root === "error") {
    return (
      <Alert variant="destructive">
        <AlertDescription>{m.invalid}</AlertDescription>
      </Alert>
    )
  }
  if (!reader || typeof root !== "object") return loading

  const active = nodes[selected]
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
      <aside
        className="flex max-h-40 shrink-0 flex-col border-b bg-muted/20 md:max-h-none md:w-60 md:border-e md:border-b-0"
        aria-label={m.contents}
      >
        <h2 className="hidden shrink-0 border-b px-3 py-2 text-sm font-medium md:block">
          {m.contents}
        </h2>
        <button
          ref={contentsToggle}
          type="button"
          className="flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2 text-start text-sm font-medium md:hidden"
          aria-expanded={treeOpen}
          aria-controls={treeId}
          onClick={() => setTreeOpen((open) => !open)}
        >
          {m.contents}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={treeOpen ? undefined : "-rotate-90 rtl:rotate-90"}
          />
        </button>
        <ul
          id={treeId}
          className={`${treeOpen ? "block" : "hidden md:block"} min-h-0 overflow-auto overscroll-contain p-1.5`}
        >
          <TreeEntry
            entry={root.entry}
            nodes={nodes}
            selected={selected}
            expanded={expanded}
            onSelect={selectEntry}
            onToggle={toggleGroup}
            messages={m}
          />
        </ul>
      </aside>
      <div className="flex min-h-80 min-w-0 flex-1 flex-col md:min-h-0">
        {active === "error" ? (
          <Alert variant="destructive">
            <AlertDescription>{m.readError}</AlertDescription>
          </Alert>
        ) : typeof active === "object" ? (
          <ObjectPanel
            key={selected}
            info={active}
            reader={reader}
            lang={lang}
            messages={m}
          />
        ) : (
          <p
            role="status"
            className="flex items-center justify-center gap-2 p-5 text-sm"
          >
            <Spinner aria-hidden="true" />
            {m.reading}
          </p>
        )}
      </div>
    </div>
  )
}
