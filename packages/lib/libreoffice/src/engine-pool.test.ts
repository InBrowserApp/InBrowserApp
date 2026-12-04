import { readFileSync } from "node:fs"
import { afterEach, expect, test, vi } from "vitest"
import { createExpandedEngineUrl } from "./engine-pool"

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("preloads eight threads in the pinned engine script", async () => {
  const source = readFileSync(
    new URL(
      import.meta.resolve("@matbee/libreoffice-converter/wasm/soffice.js")
    ),
    "utf8"
  )
  const get = vi.fn().mockResolvedValue(new Response(source))
  vi.stubGlobal("fetch", get)
  const makeUrl = vi
    .spyOn(URL, "createObjectURL")
    .mockReturnValue("blob:engine")

  expect(await createExpandedEngineUrl("/engine.js")).toBe("blob:engine")
  expect(get).toHaveBeenCalledWith("/engine.js", {
    credentials: "omit",
    redirect: "error",
  })
  const blob = makeUrl.mock.calls[0]![0] as Blob
  expect(await blob.text()).toBe(
    source.replace("var pthreadPoolSize=4;", "var pthreadPoolSize=8;")
  )
})

test("reports an engine build with a different initializer", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response("different initializer"))
  )
  await expect(createExpandedEngineUrl("/engine.js")).rejects.toThrow(
    "Unrecognized engine script"
  )
})
