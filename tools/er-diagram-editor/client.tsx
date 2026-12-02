import { useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import {
  BookOpen,
  Download,
  FileJson2,
  FileImage,
  Folder,
  LayoutGrid,
  Link2,
  Plus,
  Table2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Canvas } from "./canvas"
import type { EditorMessages } from "./messages"
import {
  EMPTY_PROJECT,
  EXAMPLE_PROJECT,
  addTable,
  autoLayout,
  readProject,
  withoutColumnLinks,
} from "./model"
import type { Project, Table } from "./model"
import { RelationshipEditor, TableEditor } from "./editors"

export default function Editor({
  messages: m,
  direction = "ltr",
}: {
  messages: EditorMessages
  direction?: "ltr" | "rtl"
}) {
  const [project, setProject] = useState(EXAMPLE_PROJECT)
  const [selected, setSelected] = useState("")
  const [reveal, setReveal] = useState<Table>()
  const [previous, setPrevious] = useState<Project>()
  const [panel, setPanel] = useState("tables")
  const [importError, setImportError] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const table =
    project.tables.find(({ id }) => id === selected) ?? project.tables[0]

  function replace(next: Project, remember = true) {
    setPrevious(remember ? project : undefined)
    setReveal(next.tables[0])
    setProject(next)
    setSelected(next.tables[0]?.id ?? "")
    setPanel("tables")
    setImportError(false)
  }

  function updateTable(id: string, update: (table: Table) => Table) {
    setPrevious(undefined)
    setProject((current) => ({
      ...current,
      tables: current.tables.map((table) =>
        table.id === id ? update(table) : table
      ),
    }))
  }

  function remove(table: Table, column?: string) {
    setPrevious(project)
    setProject((current) => ({
      ...current,
      tables: column
        ? current.tables.map((item) =>
            item.id === table.id
              ? {
                  ...item,
                  columns: item.columns.filter(({ id }) => id !== column),
                }
              : item
          )
        : current.tables.filter(({ id }) => id !== table.id),
      relationships: withoutColumnLinks(
        current.relationships,
        column ? [column] : table.columns.map(({ id }) => id)
      ),
    }))
  }

  function add() {
    const next = addTable(project)
    setPrevious(undefined)
    setProject(next.project)
    setReveal(next.table)
    select(next.table.id)
  }

  function select(id: string) {
    setSelected(id)
    setPanel("tables")
  }

  async function open(file: File) {
    try {
      replace(readProject(await file.text()))
    } catch {
      setImportError(true)
    }
  }

  function saveSvg() {
    if (!svg.current) return
    const exportSvg = svg.current.cloneNode(true) as SVGSVGElement
    exportSvg.removeAttribute("style")
    exportSvg.removeAttribute("class")
    for (const element of exportSvg.querySelectorAll(
      "[class], [tabindex], [role]"
    )) {
      element.removeAttribute("class")
      element.removeAttribute("tabindex")
      element.removeAttribute("role")
      element.removeAttribute("aria-keyshortcuts")
    }
    const xml = new XMLSerializer().serializeToString(exportSvg)
    downloadBlob(new Blob([xml], { type: "image/svg+xml" }), "er-diagram.svg")
  }

  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl border bg-card p-3">
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={add}>
            <Plus />
            {m.addTable}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              const tables = autoLayout(project.tables)
              setPrevious(project)
              setProject({ ...project, tables })
              setReveal(tables.find(({ id }) => id === table?.id))
            }}
            disabled={project.tables.length === 0}
          >
            <LayoutGrid />
            {m.autoLayout}
          </Button>
        </div>
        <div className="flex flex-wrap gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => replace(EMPTY_PROJECT)}
          >
            <FileJson2 />
            {m.newDiagram}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => replace(EXAMPLE_PROJECT)}
          >
            <BookOpen />
            {m.example}
          </Button>
          {previous && (
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label={m.undoReplace}
              title={m.undoReplace}
              onClick={() => replace(previous, false)}
            >
              <Undo2 />
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => fileInput.current?.click()}
          >
            <Folder />
            {m.openProject}
          </Button>
          <input
            type="file"
            accept=".json,application/json"
            ref={fileInput}
            className="hidden"
            aria-label={m.openProject}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void open(file)
            }}
          />
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() =>
              downloadBlob(
                new Blob([JSON.stringify(project, null, 2)], {
                  type: "application/json",
                }),
                "er-diagram.json"
              )
            }
          >
            <Download />
            {m.saveProject}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={saveSvg}
            disabled={!table}
          >
            <FileImage />
            {m.exportSvg}
          </Button>
        </div>
      </div>
      {importError && (
        <p
          role="alert"
          className="rounded-md border border-destructive/40 p-3 text-sm text-destructive"
        >
          {m.badProject}
        </p>
      )}
      <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(310px,350px)]">
        <Canvas
          project={project}
          selected={table?.id ?? ""}
          onSelect={select}
          reveal={reveal}
          onMove={(id, point) =>
            updateTable(id, (table) => ({ ...table, ...point }))
          }
          svg={svg}
          messages={m}
        />
        <Tabs
          value={panel}
          dir={direction}
          onValueChange={setPanel}
          className="min-w-0 gap-0 rounded-xl border bg-card p-3"
        >
          <TabsList className="grid h-auto w-full grid-cols-2">
            <TabsTrigger value="tables" className="min-w-0 whitespace-normal">
              <Table2 className="shrink-0" />
              {m.tables}
            </TabsTrigger>
            <TabsTrigger
              value="relationships"
              className="min-w-0 whitespace-normal"
            >
              <Link2 className="shrink-0" />
              {m.relationships}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tables" className="pt-4">
            {table ? (
              <TableEditor
                table={table}
                project={project}
                select={(id) => {
                  setSelected(id)
                  setReveal(project.tables.find((table) => table.id === id))
                }}
                messages={m}
                update={(update) => updateTable(table.id, update)}
                removeTable={() => remove(table)}
                removeColumn={(id) => remove(table, id)}
              />
            ) : (
              <p className="p-2 text-sm text-muted-foreground">
                {m.emptyDiagram}
              </p>
            )}
          </TabsContent>
          <TabsContent value="relationships" className="pt-4">
            <RelationshipEditor
              project={project}
              update={(relationships) => {
                setPrevious(project)
                setProject({ ...project, relationships })
              }}
              messages={m}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
