import type { LucideProps } from "lucide-react"
import { Wrench } from "@workspace/ui/icons"
import { iconMap } from "./tool-icon-map"

function ToolIcon({ icon, ...props }: LucideProps & { icon: string }) {
  const Icon = iconMap[icon] ?? Wrench
  return <Icon {...props} />
}

export { ToolIcon, iconMap as toolIconMap }
