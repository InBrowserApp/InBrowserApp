export type Task = { text: string; done: boolean }

export function parseTasks(input: string) {
  const tasks: Task[] = []
  for (const line of input.split(/\r\n?|\n/)) {
    const text = line.trim()
    if (!text) continue
    const match = /^[-*] \[([ xX])\]\s+(.+)$/s.exec(text)
    tasks.push(
      match
        ? { done: match[1] !== " ", text: match[2]! }
        : { done: false, text }
    )
  }
  return tasks
}

export function checklist(tasks: Task[]) {
  return tasks
    .map((task) => (task.done ? "- [x] " : "- [ ] ") + task.text)
    .join("\n")
}

export function tooLarge(tasks: Task[]) {
  return (
    tasks.length > 500 ||
    tasks.reduce((sum, t) => sum + t.text.length, 0) > 100000
  )
}
