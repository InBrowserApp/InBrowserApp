// The upstream browser build exposes a global and is loaded as a classic
// script inside this worker. Its Node entry depends on Node streams.
self.onmessage = async ({ data: { rendererUrl, layers } }) => {
  importScripts(rendererUrl)
  const rendered = []
  for (const layer of layers) {
    rendered.push(await renderLayer(layer))
  }
  self.postMessage(rendered)
}

function renderLayer({ contents, color, isDrill, isOutline }) {
  return new Promise((resolve) => {
    let incomplete = false
    const renderer = self.gerberToSvg(
      isDrill
        ? contents.replace(/^[ \t]*;[ \t]+(?=(?:FILE_FORMAT|FORMAT)=)/gm, ";")
        : contents.replace(/%T[FADO][^%]*%/g, ""),
      {
        filetype: isDrill ? "drill" : "gerber",
        attributes: { color },
        plotAsOutline: isOutline,
      },
      (error, svg) => {
        const viewBox = renderer.viewBox
        resolve({
          svg: error ? "" : svg,
          viewBox,
          units: renderer.units,
          incomplete,
        })
      }
    )
    renderer.on("warning", ({ message }) => {
      if (isDrill && message === "tool 0 is not defined") return
      if (
        /not recognized|not defined|unknown tool|impossible arc|ignored|units not set/i.test(
          message
        )
      ) {
        incomplete = true
      }
    })
  })
}
