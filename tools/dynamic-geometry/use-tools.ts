import { useState } from "react"
import { construct, type Tool } from "./construction"
import type { Geometry, Point } from "./core/model"
import { applyCustomTool, captureTool } from "./custom-tools"
import { compileExpression } from "./expression"
import { makeLocus, nextShapeId } from "./sampled-paths"
import type { Messages } from "./toolbar"
import type { useSketch } from "./use-sketch"

type Mode =
  | { kind: "capture"; ids: number[] }
  | { kind: "apply"; index: number; ids: number[] }

export function useTools(
  sketch: ReturnType<typeof useSketch>,
  messages: Messages,
  geometry: Map<number, Geometry>,
  setNotice: (notice: string) => void
) {
  const [tool, setTool] = useState<Tool>("move")
  const [input, setInput] = useState<number[]>([])
  const [selected, setSelected] = useState<number>()
  const [graphOpen, setGraphOpen] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)
  const [mode, setMode] = useState<Mode>()
  const { project, shapes, commit, commitProject } = sketch
  const selectedShape = shapes.find((shape) => shape.id === selected)
  const selectedGraph =
    selectedShape?.kind === "graph" ? selectedShape : undefined

  function selectTool(next: Tool) {
    setTool(next)
    setInput([])
    setSelected(undefined)
    setGraphOpen(false)
    setCustomOpen(false)
    setMode(undefined)
    setNotice("")
  }

  function activate(position: Point, target: number | undefined) {
    setNotice("")
    if (mode?.kind === "capture") {
      if (target === undefined) return
      const ids = mode.ids.includes(target)
        ? mode.ids.filter((id) => id !== target)
        : [...mode.ids, target]
      setMode({ ...mode, ids })
      return
    }
    if (mode?.kind === "apply") {
      const custom = project.tools[mode.index]!
      const result = construct("point", shapes, [], position, target, geometry)!
      const id = result.selected!
      if (mode.ids.includes(id)) return
      const ids = [...mode.ids, id]
      if (ids.length < custom.inputs.length) {
        if (result.shapes !== shapes) commit(result.shapes)
        setMode({ ...mode, ids })
      } else {
        const built = applyCustomTool(result.shapes, custom, ids)
        commit(built.shapes)
        setMode({ ...mode, ids: [] })
        setSelected(built.selected)
      }
      return
    }
    if (tool === "move") {
      setSelected(target)
      setGraphOpen(false)
      return
    }
    if (tool === "locus") {
      if (target === undefined) return
      if (!input.length) {
        if (shapes.find((shape) => shape.id === target)?.kind === "onCurve")
          setInput([target])
        return
      }
      const locus =
        geometry.get(target)?.type === "point" &&
        makeLocus(shapes, input[0]!, target)
      if (!locus) {
        setNotice(messages.locusInvalid)
        return
      }
      commit([...shapes, locus])
      setInput([])
      setSelected(locus.id)
      return
    }
    const result = construct(tool, shapes, input, position, target, geometry)
    if (!result) return
    if (result.shapes !== shapes) commit(result.shapes)
    setInput(result.input)
    setSelected(result.selected)
  }

  function plot(formula: string) {
    try {
      compileExpression(formula)
    } catch {
      setNotice(messages.invalidExpression)
      return
    }
    const id = selectedGraph?.id ?? nextShapeId(shapes)
    const graph = {
      ...selectedGraph,
      id,
      kind: "graph" as const,
      refs: [],
      expression: formula,
    }
    commit(
      selectedGraph
        ? shapes.map((shape) => (shape.id === id ? graph : shape))
        : [...shapes, graph]
    )
    selectTool("move")
    setSelected(id)
  }

  function chooseCustom(index: number) {
    setMode({ kind: "apply", index, ids: [] })
    setSelected(undefined)
    setNotice("")
  }

  function saveCustom(name: string) {
    if (mode?.kind !== "capture" || !name) return
    const custom = captureTool(shapes, mode.ids, name)
    if (!custom) {
      setNotice(messages.toolInvalid)
      return
    }
    commitProject({ ...project, tools: [...project.tools, custom] })
    chooseCustom(project.tools.length)
  }

  const instruction =
    mode?.kind === "capture"
      ? messages.toolOutputs
      : mode?.kind === "apply"
        ? messages.toolInput
            .replace("{current}", String(mode.ids.length + 1))
            .replace(
              "{total}",
              String(project.tools[mode.index]?.inputs.length ?? 0)
            )
        : ""
  const selection = [
    ...(mode?.ids ?? input),
    ...(selected === undefined ? [] : [selected]),
  ]
  return {
    tool,
    selectTool,
    selectObject(id: number) {
      selectTool("move")
      setSelected(id)
    },
    activate,
    instruction,
    selection,
    selectedShape,
    selectedGraph,
    inputCount: input.length,
    moving: tool === "move" && !mode,
    graphOpen,
    toggleGraph() {
      setGraphOpen(!graphOpen)
      setCustomOpen(false)
      setTool("move")
      setInput([])
      setMode(undefined)
      setNotice("")
    },
    plot,
    chooseGraph(id?: number) {
      setSelected(id)
      setNotice("")
    },
    customOpen,
    toggleCustom() {
      setCustomOpen(!customOpen)
      setGraphOpen(false)
      setTool("move")
      setInput([])
      setMode(undefined)
      setNotice("")
    },
    customIndex: mode?.kind === "apply" ? mode.index : undefined,
    outputCount: mode?.kind === "capture" ? mode.ids.length : undefined,
    capture() {
      setMode({
        kind: "capture",
        ids: selected === undefined ? [] : [selected],
      })
      setSelected(undefined)
      setNotice("")
    },
    chooseCustom,
    saveCustom,
    deleteCustom() {
      if (mode?.kind !== "apply") return
      commitProject({
        ...project,
        tools: project.tools.filter((_, index) => index !== mode.index),
      })
      setMode(undefined)
    },
  }
}
