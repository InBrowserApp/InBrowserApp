import {
  colorLuminance,
  luminanceContrast,
  textContrastThresholds,
} from "@workspace/color-contrast"

const solid = {
  fill: "#2563eb",
  over: "#1d4ed8",
  ink: "#ffffff",
  edge: "#1e40af",
  font: 16,
  x: 24,
  y: 12,
  radius: 10,
  border: 0,
}
export const presets = {
  solid,
  outline: {
    ...solid,
    fill: "#ffffff",
    over: "#ecfdf5",
    ink: "#065f46",
    edge: "#047857",
    radius: 6,
    border: 2,
  },
  pill: {
    ...solid,
    fill: "#7e22ce",
    over: "#581c87",
    edge: "#581c87",
    radius: 64,
    x: 32,
  },
}
export type Settings = typeof solid
export const colors = ["fill", "over", "ink", "edge"] as const
export const ranges = {
  font: [12, 32],
  x: [0, 48],
  y: [0, 24],
  radius: [0, 64],
  border: [0, 8],
} as const

export const validColor = (value: string) => /^#[0-9a-f]{6}$/i.test(value)

function luminance(hex: string) {
  const n = Number.parseInt(hex.slice(1), 16)
  return colorLuminance({ r: n >> 16, g: (n >> 8) & 255, b: n & 255 })
}
export function contrast(fg: string, bg: string) {
  const ratio = luminanceContrast(luminance(fg), luminance(bg))
  return {
    value: (Math.floor(ratio * 100) / 100).toFixed(2),
    pass: ratio >= textContrastThresholds.aaNormal,
  }
}

export function markup(text: string) {
  const escaped = text
    .trim()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
  return escaped
    ? `<button type="button" class="custom-button" dir="auto">${escaped}</button>`
    : ""
}

export function stylesheet(s: Settings) {
  if (!colors.every((key) => validColor(s[key]))) return ""
  return `.custom-button {
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${s.y}px ${s.x}px;
  border: ${s.border ? s.border + "px solid " + s.edge : "none"};
  border-radius: ${s.radius}px;
  background-color: ${s.fill};
  color: ${s.ink};
  font-family: inherit;
  font-size: ${s.font}px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  text-decoration: none;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.custom-button:hover {
  background-color: ${s.over};
}

.custom-button:focus-visible {
  outline: 3px solid #0f172a;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px #ffffff;
}`
}
