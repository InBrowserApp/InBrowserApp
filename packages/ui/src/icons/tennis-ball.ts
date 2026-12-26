import { createLucideIcon } from "lucide-react"

export const TennisBall = createLucideIcon("TennisBall", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "ball" }],
  [
    "path",
    { d: "M2 12A10 10 0 0 0 12 2M12 22A10 10 0 0 1 22 12", key: "seams" },
  ],
])
