// LibreOffice can start another pthread while synchronously saving an ODT with
// images. Emscripten cannot finish starting it until the call returns. Preload
// more threads for this export with the pinned runtime's pool initializer.
const defaultPool = "var pthreadPoolSize=4;"

export async function createOdtEngineUrl(engine: string) {
  const response = await fetch(engine, {
    credentials: "omit",
    redirect: "error",
  })
  if (!response.ok) throw new Error("Engine script unavailable")
  const script = await response.text()
  if (!script.includes(defaultPool))
    throw new Error("Unrecognized engine script")
  return URL.createObjectURL(
    new Blob([script.replace(defaultPool, "var pthreadPoolSize=8;")], {
      type: "text/javascript",
    })
  )
}
