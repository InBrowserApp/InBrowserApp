import type {
  Box,
  DraftField,
  FieldKind,
  PageSize,
  Point,
  Widget,
} from "./types"

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value))
}

export function fitBox(box: Box): Box {
  const width = clamp(box.width, 1, 100)
  const height = clamp(box.height, 1, 100)
  return {
    left: clamp(box.left, 0, 100 - width),
    top: clamp(box.top, 0, 100 - height),
    width,
    height,
  }
}

export function widgetBox(kind: FieldKind, point: Point, page: PageSize) {
  const square = kind === "checkbox" || kind === "radio"
  const width = square ? 4.8 : 34
  const height = square ? Math.min(20, (width * page.width) / page.height) : 6
  return fitBox({
    left: point.left - width / 2,
    top: point.top - height / 2,
    width,
    height,
  })
}

export function radioOptions(
  first: Widget,
  secondId: number,
  secondValue: string
) {
  const { height } = first.box
  const gap = 1.5
  const top = Math.min(first.box.top, 100 - height * 2 - gap)
  return [
    { ...first, box: { ...first.box, top } },
    {
      ...first,
      id: secondId,
      value: secondValue,
      box: { ...first.box, top: top + height + gap },
    },
  ]
}

export function choices(value: string) {
  return value
    .split(/\r?\n/)
    .map((choice) => choice.trim())
    .filter(Boolean)
}

function conflictingName(name: string, other: string) {
  return (
    name === other ||
    name.startsWith(`${other}.`) ||
    other.startsWith(`${name}.`)
  )
}

export function availableName(kind: FieldKind, start: number, names: string[]) {
  let index = start
  while (names.some((name) => conflictingName(`${kind}-${index}`, name)))
    index++
  return `${kind}-${index}`
}

export function fieldProblem(
  field: DraftField,
  drafts: DraftField[],
  existing: string[]
) {
  const name = field.name.trim()
  const others = [
    ...existing,
    ...drafts
      .filter((other) => other.id !== field.id)
      .map((other) => other.name.trim()),
  ]
  if (
    !name ||
    name.split(".").some((part) => !part) ||
    others.some((other) => other && conflictingName(name, other))
  )
    return "invalidName"
  const options =
    field.kind === "radio"
      ? field.widgets.map(({ value }) => value.trim())
      : field.kind === "dropdown"
        ? choices(field.choices)
        : null
  if (
    options &&
    (options.length < 2 ||
      options.some((option) => !option) ||
      new Set(options).size !== options.length)
  )
    return "invalidChoices"
  return undefined
}
