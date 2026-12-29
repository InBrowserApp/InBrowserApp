import { afterEach, expect, test, vi } from "vitest"

afterEach(() => vi.unstubAllGlobals())

test("reports malformed JSON without exposing its contents and accepts a corrected export", async () => {
  const postMessage = vi.fn()
  vi.stubGlobal("self", { postMessage })
  await import("./worker")
  async function compare(followers: string) {
    const data = [
      new File([followers], "followers_1.json"),
      new File(
        ['{"relationships_following":[{"title":"Sam"}]}'],
        "following.json"
      ),
    ]
    await self.onmessage?.(new MessageEvent("message", { data }))
  }

  await compare('{"private_record":')
  expect(postMessage).toHaveBeenCalledWith("invalid")
  await compare('[{"string_list_data":[{"value":"sam"}]}]')
  expect(postMessage).toHaveBeenLastCalledWith({
    onlyFollowing: [],
    onlyFollowers: [],
    mutual: ["sam"],
  })
})
