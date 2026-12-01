const svgNamespace = "http://www.w3.org/2000/svg"
const xlinkNamespace = "http://www.w3.org/1999/xlink"
const rootAttributes = `xmlns="${svgNamespace}" xmlns:xlink="${xlinkNamespace}"`

interface Icon {
  readonly id: string
  readonly name: string
  readonly viewBox: string
  readonly symbol: string
}

function nextSymbolId(name: string, used: ReadonlySet<string>) {
  const stem = name
    .replace(/\.svg$/i, "")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  const base = /^[a-z]/.test(stem) ? stem : stem ? `icon-${stem}` : "icon"

  let id = base
  let suffix = 2
  while (used.has(id)) {
    id = `${base}-${suffix++}`
  }
  return id
}

function previewSvg(icon: Icon) {
  const size = icon.viewBox.split(" ").slice(2).join(" ")
  return `<svg ${rootAttributes} viewBox="0 0 ${size}">${icon.symbol}<use href="#${icon.id}"/></svg>`
}

function spriteSvg(icons: readonly Icon[]) {
  return `<svg ${rootAttributes}>
${icons.map((icon) => `  ${icon.symbol}`).join("\n")}
</svg>
`
}

function useSnippet(id: string) {
  return `<svg width="24" height="24" aria-hidden="true">\n  <use href="sprite.svg#${id}"></use>\n</svg>`
}

export {
  nextSymbolId,
  previewSvg,
  spriteSvg,
  svgNamespace,
  useSnippet,
  xlinkNamespace,
}
export type { Icon }
