export const initial = {
  dark: false,
  blur: 16,
  opacity: 60,
  saturation: 135,
  border: 55,
  radius: 24,
}
export const controls = [
  ["blur", 40, "px"],
  ["opacity", 100, "%"],
  ["saturation", 200, "%"],
  ["border", 100, "%"],
  ["radius", 64, "px"],
] as const

export function styles(s: typeof initial) {
  const tint = s.dark ? "15, 23, 42" : "255, 255, 255"
  const filter = `blur(${s.blur}px) saturate(${s.saturation}%)`
  const base = `.glass-panel {
  color: ${s.dark ? "#ffffff" : "#0f172a"};
  background-color: rgb(${tint});
  border: 1px solid rgba(255, 255, 255, ${s.border / 100});
  border-radius: ${s.radius}px;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.15);
}`
  const css = `${base}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .glass-panel {
    background-color: rgba(${tint}, ${s.opacity / 100});
    -webkit-backdrop-filter: ${filter};
    backdrop-filter: ${filter};
  }
}

@media (prefers-reduced-transparency: reduce) {
  .glass-panel {
    background-color: rgb(${tint});
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}`
  return { base, css }
}
