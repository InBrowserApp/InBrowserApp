// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

import Client from "./client"
import { inspectPackage, ManifestError, readCpl } from "./inspect"
import m from "./messages/en.json"

vi.mock("./inspect", async (orig) => ({
  ...(await orig<typeof import("./inspect")>()),
  inspectPackage: vi.fn(),
  readCpl: vi.fn(),
}))

const composition = {
  id: "film",
  source: "CPL.xml",
  title: "Field Notes",
  standard: "SMPTE",
  duration: 1,
  runtime: 65.003,
  reels: 2,
  languages: ["fr", "not a tag!"],
  dependencies: [],
}
const file = Object.defineProperty(
  new File([], "source.xml"),
  "webkitRelativePath",
  {
    value: "Delivery/source.xml",
  }
)

beforeEach(() => vi.resetAllMocks())
afterEach(cleanup)

function setup() {
  const { container } = render(<Client messages={m} lang="en" />)
  const folder = container.querySelector("input[webkitdirectory]")!
  const cpl = container.querySelector(
    "input[type=file]:not([webkitdirectory])"
  )!
  return {
    folder: () => fireEvent.change(folder, { target: { files: [file] } }),
    cpl: () => fireEvent.change(cpl, { target: { files: [file] } }),
  }
}

it("opens a folder and switches playlists while keeping the delivery findings", async () => {
  vi.mocked(inspectPackage).mockResolvedValue({
    checked: 5,
    compositions: [
      composition,
      {
        ...composition,
        title: "",
        runtime: undefined,
        standard: "",
        languages: [],
      },
    ],
    findings: [
      { code: "fileMissing", reference: "reel/audio.mxf" },
      { code: "noPackingList" },
    ],
  })
  const choose = setup()
  expect(screen.getByText(m.folderHint)).toBeTruthy()
  choose.folder()
  expect(await screen.findByText("00:01:05.003")).toBeTruthy()
  expect(screen.getByText("French · not a tag!")).toBeTruthy()
  expect(screen.getByText("reel/audio.mxf")).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox", { name: m.composition }), {
    target: { value: "1" },
  })
  expect(screen.getByRole("heading", { name: m.untitled })).toBeTruthy()
  expect(screen.getAllByText(m.unknown)).toHaveLength(3)
  expect(screen.getByText("reel/audio.mxf")).toBeTruthy()
})

it("retains a useful path after invalid CPL or folder selections", async () => {
  const choose = setup()
  vi.mocked(readCpl).mockRejectedValueOnce(new ManifestError("cplError"))
  choose.cpl()
  expect((await screen.findByRole("alert")).textContent).toBe(m.cplError)
  vi.mocked(readCpl).mockResolvedValueOnce({
    ...composition,
    runtime: 1,
    languages: [],
  })
  choose.cpl()
  expect(await screen.findByText(m.cplOnly)).toBeTruthy()
  expect(screen.getByText("00:00:01")).toBeTruthy()
  vi.mocked(inspectPackage).mockRejectedValueOnce(new Error("read"))
  choose.folder()
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  vi.mocked(inspectPackage).mockResolvedValueOnce({
    checked: 4,
    compositions: [composition],
    findings: [],
  })
  choose.folder()
  expect(await screen.findByText(m.complete)).toBeTruthy()
})
