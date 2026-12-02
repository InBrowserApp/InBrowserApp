import { center, type Graph } from "./graph"

export const examples: Record<"benzene" | "ethanol", Graph> = {
  benzene: {
    atoms: Array.from({ length: 6 }, (_, index) => {
      const angle = (index * Math.PI) / 3 - Math.PI / 6
      return {
        x: center.x + 117 * Math.cos(angle),
        y: center.y + 117 * Math.sin(angle),
        element: "C",
      }
    }),
    bonds: Array.from({ length: 6 }, (_, from) => ({
      from,
      to: (from + 1) % 6,
      order: from % 2 === 0 ? 2 : 1,
    })),
  },
  ethanol: {
    atoms: [
      { x: 220, y: 230, element: "C" },
      { x: 310, y: 175, element: "C" },
      { x: 410, y: 230, element: "O" },
      { x: 500, y: 175, element: "H" },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 1, to: 2, order: 1 },
      { from: 2, to: 3, order: 1 },
    ],
  },
}
