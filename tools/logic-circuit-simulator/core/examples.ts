import type { Bit, Circuit, Part } from "./circuit"

type ExampleRow = [part: Part, label: string, pins?: number[], bit?: Bit]

function example(rows: ExampleRow[]): Circuit {
  return rows.map(([part, label, pins = [], bit = 0], index) => ({
    id: index + 1,
    part,
    label,
    pins,
    bit,
  }))
}

const examples = {
  half: example([
    ["input", "A"],
    ["input", "B", [], 1],
    ["xor", "XOR", [1, 2]],
    ["and", "AND", [1, 2]],
    ["output", "S", [3]],
    ["output", "C", [4]],
  ]),
  full: example([
    ["input", "A"],
    ["input", "B"],
    ["input", "Cin"],
    ["xor", "XOR 1", [1, 2]],
    ["and", "AND 1", [1, 2]],
    ["xor", "XOR 2", [4, 3]],
    ["and", "AND 2", [4, 3]],
    ["or", "OR", [5, 7]],
    ["output", "S", [6]],
    ["output", "Cout", [8]],
  ]),
  blank: example([]),
}

export { examples }
