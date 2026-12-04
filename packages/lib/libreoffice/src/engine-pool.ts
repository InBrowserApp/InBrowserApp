// Some LibreOffice calls need more threads than the default pool provides.
// Preload them so they can start while a synchronous native call is running.
const defaultPool = "var pthreadPoolSize=4;"

export async function createExpandedEngineUrl(engine: string) {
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
