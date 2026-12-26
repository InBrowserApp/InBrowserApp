import { parseDecimalText } from "@workspace/localized-number"

// Use integer thousandths so equal paths stay equal even with fractional durations.
function duration(text: string, lang: string) {
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    !/^\+?(?:\d+\.?\d{0,3}|\.\d{1,3})$/.test(parsed.value)
  )
    return
  const value = Number(parsed.value)
  return value <= 1_000_000 ? Math.round(value * 1000) : undefined
}

type Task = {
  name: string
  line: number
  duration: number
  predecessors: string[]
  next: Task[]
  earlyStart: number
  earlyFinish: number
  lateStart: number
  lateFinish: number
  total: number
  free: number
  paths: bigint
}

type Problem = {
  kind:
    | "format"
    | "durationError"
    | "limit"
    | "empty"
    | "duplicate"
    | "unknown"
    | "cycle"
  line?: number
  name?: string
}
export type Schedule = {
  kind: "valid"
  tasks: Task[]
  finish: number
  paths: bigint
  pathAt: (index: bigint) => string[]
}

function validName(name: string) {
  return (
    /^[\p{L}\p{N}]/u.test(name) &&
    !/[,，、､،;；\p{Cc}\p{Bidi_Control}]/u.test(name)
  )
}

export function schedule(source: string, lang: string): Schedule | Problem {
  if (source.length > 30_000) return { kind: "limit" }
  const byName = new Map<string, Task>()
  for (const [index, raw] of source.split(/\r\n?|\n/).entries()) {
    if (!raw.trim()) continue
    if (byName.size === 100) return { kind: "limit" }
    const line = index + 1
    const [name = "", time = "", deps = "", ...extra] = raw
      .split(/[;；\t]/)
      .map((v) => v.trim())
    const predecessors = deps
      ? [...new Set(deps.split(/[,，、､،]/).map((v) => v.trim()))]
      : []
    const names = [name, ...predecessors]
    if (!time || extra.length || !names.every(validName))
      return { kind: "format", line }
    if (names.some((v) => Array.from(v).length > 60)) return { kind: "limit" }
    if (byName.has(name)) return { kind: "duplicate", line, name }
    const length = duration(time, lang)
    if (length === undefined) return { kind: "durationError", line }
    byName.set(name, {
      line,
      name,
      predecessors,
      duration: length,
      next: [],
      earlyStart: 0,
      earlyFinish: 0,
      lateStart: 0,
      lateFinish: 0,
      total: 0,
      free: 0,
      paths: 0n,
    })
  }
  if (!byName.size) return { kind: "empty" }

  // Visit dependencies first, regardless of the order in the spreadsheet.
  const tasks: Task[] = []
  const visiting = new Set<Task>()
  const done = new Set<Task>()
  function visit(task: Task): Problem | undefined {
    if (done.has(task)) return
    if (visiting.has(task))
      return { kind: "cycle", line: task.line, name: task.name }
    visiting.add(task)
    for (const name of task.predecessors) {
      const before = byName.get(name)
      if (!before) return { kind: "unknown", line: task.line, name }
      const error = visit(before)
      if (error) return error
      before.next.push(task)
      task.earlyStart = Math.max(task.earlyStart, before.earlyFinish)
    }
    task.earlyFinish = task.earlyStart + task.duration
    visiting.delete(task)
    done.add(task)
    tasks.push(task)
    return undefined
  }
  for (const task of byName.values()) {
    const error = visit(task)
    if (error) return error
  }
  const finish = Math.max(...tasks.map((t) => t.earlyFinish))
  const tight = (task: Task) =>
    task.next.filter((t) => t.earlyStart === task.earlyFinish)
  const count = (list: Task[]) => list.reduce((sum, t) => sum + t.paths, 0n)
  for (const task of [...tasks].reverse()) {
    task.lateFinish = Math.min(finish, ...task.next.map((t) => t.lateStart))
    task.lateStart = task.lateFinish - task.duration
    task.total = task.lateStart - task.earlyStart
    task.free =
      Math.min(finish, ...task.next.map((t) => t.earlyStart)) - task.earlyFinish
    if (task.total === 0)
      task.paths = task.next.length ? count(tight(task)) : 1n
  }

  // Each branch stores its suffix count. Skip entire groups of tied paths.
  const roots = tasks.filter((t) => !t.predecessors.length)
  function pathAt(index: bigint) {
    const path: string[] = []
    let choices = roots
    while (choices.length) {
      const chosen = choices.find((t) => {
        if (index < t.paths) return true
        index -= t.paths
        return false
      })!
      path.push(chosen.name)
      choices = tight(chosen)
    }
    return path
  }
  return { kind: "valid", tasks, finish, paths: count(roots), pathAt }
}
