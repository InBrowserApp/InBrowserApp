import { createLucideIcon } from "lucide-react"

export const Pickleball = createLucideIcon("Pickleball", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "ball" }],
  [
    "path",
    {
      d: "M12 12h.01M12 6h.01M6.8 9h.01M6.8 15h.01M12 18h.01M17.2 15h.01M17.2 9h.01",
      strokeWidth: "2.8",
      key: "holes",
    },
  ],
])
