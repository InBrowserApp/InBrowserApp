export function pngDownloadName(name: string, compressed: boolean) {
  const stem = name.replace(/\.[^.]*$/, "").trim() || "animation"
  return `${stem}${compressed ? "-compressed" : ""}.png`
}
