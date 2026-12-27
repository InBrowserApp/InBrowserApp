export const styles = ["ring", "dots", "bars"] as const
type Style = (typeof styles)[number]
export type Settings = {
  style: Style
  size: number
  duration: number
  color: string
}
export const defaults: Settings = {
  style: "ring",
  size: 40,
  duration: 900,
  color: "#2563eb",
}

export function markup(style: Style, text: string) {
  const label = text
    .trim()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
  if (!label) return ""
  const marks = style === "ring" ? "" : "<span></span>".repeat(3)
  return `<span class="loading-status" role="status">
  <span class="loading-spinner" aria-hidden="true">${marks}</span>
  <span dir="auto">${label}</span>
</span>`
}

export function stylesheet({ style, size, duration, color }: Settings) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return ""
  const ring = style === "ring"
  const dots = style === "dots"
  const name = "loading-" + style
  const shape = ring
    ? `  box-sizing: border-box;
  border: ${Math.round(size / 10)}px solid ${color}40;
  border-top-color: ${color};
  border-radius: 50%;`
    : `  display: inline-flex;
  align-items: center;
  justify-content: space-between;
}

.loading-spinner > span {
  width: 25%;
  ${dots ? "aspect-ratio: 1;" : "height: 100%;"}
  background-color: ${color};
  border-radius: ${dots ? "50%" : "999px"};`
  const motion = ring
    ? "to { transform: rotate(1turn); }"
    : `50% { transform: ${dots ? "scale(0.55)" : "scaleY(0.35)"}; }`
  const delays = ring
    ? ""
    : `
  .loading-spinner > span:nth-child(2) {
    animation-delay: -${(duration * 2) / 3}ms;
  }
  .loading-spinner > span:nth-child(3) {
    animation-delay: -${duration / 3}ms;
  }`
  return `.loading-status {
  display: inline-flex;
  align-items: center;
  gap: 0.625em;
  overflow-wrap: anywhere;
}

.loading-spinner {
  flex: none;
  width: ${size}px;
  height: ${size}px;
${shape}
}

@keyframes ${name} {
  ${motion}
}

@media (prefers-reduced-motion: no-preference) {
  .loading-spinner${ring ? "" : " > span"} {
    animation: ${name} ${duration}ms ${ring ? "linear" : "ease-in-out"} infinite;
  }${delays}
}`
}
