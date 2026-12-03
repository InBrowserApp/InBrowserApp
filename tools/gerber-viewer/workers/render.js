// The upstream browser build exposes a global and is loaded as a classic
// script inside this worker. Its Node entry depends on Node streams.
self.onmessage = async ({ data: { rendererUrl, layers } }) => {
  importScripts(rendererUrl)
  for (const layer of layers) {
    const result = await renderLayer(layer)
    self.postMessage(result)
  }
  self.postMessage(null)
}

function renderLayer({ id, contents, color, isDrill, isOutline }) {
  return new Promise((resolve) => {
    let incomplete = false
    const renderer = self.gerberToSvg(
      isDrill ? contents : contents.replace(/%T[FADO][^%]*%/g, ""),
      {
        filetype: isDrill ? "drill" : "gerber",
        attributes: { color },
        plotAsOutline: isOutline,
      },
      (error, svg) => {
        const viewBox = renderer.viewBox
        resolve({
          id,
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
