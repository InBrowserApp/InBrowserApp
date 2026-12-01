// @vitest-environment jsdom
import { readFileSync } from "node:fs"
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest"

import ApkPermissionComparison from "./client"
import messages from "./messages/en.json"

const fixtures = "tools/apk-permission-comparison/fixtures"
const older = new File([readFileSync(`${fixtures}/older.apk`)], "older.apk")
const newer = new File([readFileSync(`${fixtures}/newer.apk`)], "newer.apk")
const originalBuffer = Object.getOwnPropertyDescriptor(
  Blob.prototype,
  "arrayBuffer"
)
const emptyZip = Uint8Array.from(
  atob("UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA=="),
  (char) => char.charCodeAt(0)
)

beforeAll(() => {
  Object.defineProperty(Blob.prototype, "arrayBuffer", {
    configurable: true,
    value(this: Blob) {
      return new Promise<ArrayBuffer>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as ArrayBuffer)
        reader.onerror = reject
        reader.readAsArrayBuffer(this)
      })
    },
  })
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
afterAll(() => {
  if (originalBuffer)
    Object.defineProperty(Blob.prototype, "arrayBuffer", originalBuffer)
  else Reflect.deleteProperty(Blob.prototype, "arrayBuffer")
})

function setup() {
  const { container } = render(
    <ApkPermissionComparison lang="en" messages={messages} />
  )
  const inputs =
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  return {
    chooseOlder: (file = older) =>
      fireEvent.change(inputs[0]!, { target: { files: [file] } }),
    chooseNewer: (file = newer) =>
      fireEvent.change(inputs[1]!, { target: { files: [file] } }),
  }
}

describe("APK Permission Comparison", () => {
  it("opens genuine APKs, identifies SDK and flag changes, copies the report and swaps sides", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    const { chooseOlder, chooseNewer } = setup()
    chooseOlder()
    chooseNewer()
    await screen.findByRole("heading", { name: messages.differences })
    expect(
      within(screen.getByRole("region", { name: messages.oldApk })).getByText(
        "1.3.0 (13)"
      )
    ).toBeTruthy()
    expect(
      within(screen.getByRole("region", { name: messages.newApk })).getByText(
        "1.4.0 (14)"
      )
    ).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Added (1)" })).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Removed (1)" })).toBeTruthy()
    expect(
      screen.getByRole("heading", { name: "Changed declarations (2)" })
    ).toBeTruthy()
    expect(screen.getByText("Unchanged (2)")).toBeTruthy()
    expect(
      screen.getByText("usesPermissionFlags=neverForLocation")
    ).toBeTruthy()
    expect(screen.getByText("maxSdkVersion=28")).toBeTruthy()
    expect(screen.getByText("maxSdkVersion=32")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.copy }))
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        expect.stringContaining(
          "Added (1)\n- android.permission.POST_NOTIFICATIONS\nRemoved (1)\n- android.permission.CAMERA\nChanged declarations (2)"
        )
      )
    )
    fireEvent.click(screen.getByRole("button", { name: messages.swap }))
    expect(
      within(screen.getByRole("region", { name: messages.oldApk })).getByText(
        "1.4.0 (14)"
      )
    ).toBeTruthy()
    expect(screen.getByRole("button", { name: messages.copy })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.copy }))
    await waitFor(() =>
      expect(writeText).toHaveBeenLastCalledWith(
        expect.stringContaining("Added (1)\n- android.permission.CAMERA")
      )
    )
  })

  it("recovers from invalid or missing manifests and reports identical inputs", async () => {
    const { chooseOlder, chooseNewer } = setup()
    chooseOlder(new File(["text, not an APK"], "bad.apk"))
    expect(await screen.findByRole("alert")).toHaveProperty(
      "textContent",
      messages.invalid
    )
    chooseOlder(new File([emptyZip], "empty.apk"))
    expect(await screen.findByRole("alert")).toHaveProperty(
      "textContent",
      messages.missing
    )
    chooseOlder()
    chooseNewer(older)
    expect(await screen.findByText(messages.noChanges)).toBeTruthy()
    expect(screen.getByText("Unchanged (5)")).toBeTruthy()
  })

  it("ignores an older read that fails after the selected APK changes", async () => {
    const { chooseOlder, chooseNewer } = setup()
    const delayed = new File(["bad payload"], "slow.apk")
    let finish: (buffer: ArrayBuffer) => void = () => {}
    const pending = new Promise<ArrayBuffer>((resolve) => {
      finish = resolve
    })
    const head = new Blob()
    head.arrayBuffer = () => pending
    vi.spyOn(delayed, "slice").mockReturnValue(head)
    chooseOlder(delayed)
    chooseOlder()
    chooseNewer()
    await screen.findByRole("heading", { name: messages.differences })
    await act(async () => finish(new ArrayBuffer(0)))
    expect(screen.queryByRole("alert")).toBeNull()
  })
})
