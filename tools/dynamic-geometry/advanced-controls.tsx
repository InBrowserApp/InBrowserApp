import { Button } from "@workspace/ui/components/ui/button"
import {
  List,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Plus,
  Trash2,
  Waypoints,
  X,
} from "@workspace/ui/icons"
import type { Shape } from "./core/model"
import { type CustomTool } from "./custom-tools"
import { type Messages } from "./toolbar"

export function GraphEditor({
  messages,
  graphs,
  selected,
  onChoose,
  onSubmit,
  onClose,
}: {
  messages: Messages
  graphs: Pick<Shape, "id" | "expression">[]
  selected: number | undefined
  onChoose: (id?: number) => void
  onSubmit: (formula: string) => void
  onClose: () => void
}) {
  const graph = graphs.find((item) => item.id === selected)
  return (
    <form
      className="flex flex-wrap items-center gap-2 border-b p-2"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(
          String(new FormData(event.currentTarget).get("formula")).trim()
        )
      }}
    >
      {graphs.length > 0 && (
        <select
          aria-label={messages.editGraph}
          value={selected ?? ""}
          onChange={(event) => {
            const value = event.target.value
            onChoose(value ? Number(value) : undefined)
          }}
          className="max-w-40 rounded border bg-background px-2 py-1 text-sm"
        >
          <option value="">{messages.graph}</option>
          {graphs.map((item) => (
            <option key={item.id} value={item.id} dir="ltr">
              y = {item.expression}
            </option>
          ))}
        </select>
      )}
      <label className="flex min-w-40 flex-1 items-center gap-2 text-sm">
        {messages.expression}
        <input
          key={selected}
          name="formula"
          dir="ltr"
          className="min-w-0 flex-1 rounded border bg-background px-2 py-1 font-mono"
          defaultValue={graph?.expression ?? ""}
          placeholder="sin(x) + x/2"
          autoComplete="off"
        />
      </label>
      <Button type="submit" size="sm">
        {graph ? messages.apply : messages.plot}
      </Button>
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        onClick={onClose}
        aria-label={messages.cancel}
      >
        <X />
      </Button>
    </form>
  )
}

export function CustomToolsBar({
  messages,
  tools,
  active,
  outputCount,
  capture,
  pick,
  save,
  cancel,
  remove,
}: {
  messages: Messages
  tools: CustomTool[]
  active: number | undefined
  outputCount: number | undefined
  capture: () => void
  pick: (index: number) => void
  save: (name: string) => void
  cancel: () => void
  remove: () => void
}) {
  return (
    <div className="grid gap-2 border-b p-2">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          aria-pressed={outputCount !== undefined}
          onClick={capture}
        >
          <Plus />
          {messages.createTool}
        </Button>
        {tools.length > 0 && (
          <select
            aria-label={messages.customTools}
            value={active ?? ""}
            onChange={(event) => pick(Number(event.target.value))}
            className="max-w-48 rounded border bg-background px-2 text-sm"
          >
            <option value="" disabled>
              {messages.customTools}
            </option>
            {tools.map((tool, index) => (
              <option key={index} value={index}>
                {tool.name}
              </option>
            ))}
          </select>
        )}
        {active !== undefined && (
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={messages.deleteTool}
            title={messages.deleteTool}
            onClick={remove}
          >
            <Trash2 />
          </Button>
        )}
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={cancel}
          aria-label={messages.cancel}
        >
          <X />
        </Button>
      </div>
      {outputCount !== undefined && (
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            save(String(new FormData(event.currentTarget).get("name")).trim())
          }}
        >
          <input
            name="name"
            required
            aria-label={messages.toolName}
            placeholder={messages.toolName}
            className="rounded border bg-background px-2 py-1 text-sm"
          />
          <Button size="sm" type="submit" disabled={!outputCount}>
            {messages.apply}
          </Button>
        </form>
      )}
    </div>
  )
}

export function AdvancedBar({
  messages,
  graphOpen,
  editGraph,
  customOpen,
  objectsId,
  objectsOpen,
  toggleObjects,
  playing,
  fullscreen,
  speed,
  color,
  graph,
  custom,
  animate,
  expand,
  setSpeed,
  changeColor,
}: {
  messages: Messages
  graphOpen: boolean
  editGraph: boolean
  customOpen: boolean
  objectsId: string
  objectsOpen: boolean
  toggleObjects: () => void
  playing: boolean
  fullscreen: boolean
  speed: number
  color: string | undefined
  graph: () => void
  custom: () => void
  animate: () => void
  expand: () => void
  setSpeed: (speed: number) => void
  changeColor: (color: string) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 border-b p-2">
      <Button
        size="sm"
        variant="ghost"
        aria-pressed={graphOpen}
        onClick={graph}
      >
        {editGraph ? messages.editGraph : messages.graph}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        aria-pressed={customOpen}
        onClick={custom}
      >
        <Waypoints />
        {messages.customTools}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        aria-pressed={playing}
        onClick={animate}
      >
        {playing ? <Pause /> : <Play />}
        {playing ? messages.stopAnimation : messages.animate}
      </Button>
      <select
        aria-label={messages.animationSpeed}
        title={messages.animationSpeed}
        value={speed}
        disabled={playing}
        onChange={(event) => setSpeed(Number(event.target.value))}
        className="rounded border bg-background px-1 py-1 text-sm"
      >
        {[0.5, 1, 2].map((item) => (
          <option key={item} value={item}>
            {item}×
          </option>
        ))}
      </select>
      {color && (
        <input
          type="color"
          aria-label={messages.objectColor}
          title={messages.objectColor}
          value={color}
          onChange={(event) => changeColor(event.target.value)}
          className="h-8 w-9 rounded border bg-background p-1"
        />
      )}
      <Button
        size="sm"
        variant="ghost"
        aria-expanded={objectsOpen}
        aria-controls={objectsOpen ? objectsId : undefined}
        onClick={toggleObjects}
      >
        <List />
        {messages.objects}
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        className="ms-auto"
        aria-label={fullscreen ? messages.exitFullscreen : messages.fullscreen}
        title={fullscreen ? messages.exitFullscreen : messages.fullscreen}
        onClick={expand}
      >
        {fullscreen ? <Minimize2 /> : <Maximize2 />}
      </Button>
    </div>
  )
}
