import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import MarkdownLocalLinkChecker from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function projectFile(path: string, contents = "") {
  const file = new File([contents], path.split("/").at(-1)!)
  return Object.defineProperty(file, "webkitRelativePath", { value: path })
}

function setup() {
  const { container } = render(
    <MarkdownLocalLinkChecker messages={messages} language="en" />
  )
  return container.querySelector<HTMLInputElement>('input[type="file"]')!
}

describe("Markdown Local Link Checker", () => {
  it("shows actionable issues in the example project", async () => {
    setup()
    expect(screen.getByText(messages.folderHelp)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    const table = await screen.findByRole("table")
    expect(within(table).getAllByRole("row")).toHaveLength(4)
    expect(within(table).getByText("docs/old.md")).toBeTruthy()
    expect(
      within(table).getByText("docs/start.md#troubleshooting")
    ).toBeTruthy()
    expect(within(table).getByText("../assets/setup.png")).toBeTruthy()
    expect(screen.getByRole("button", { name: messages.copy })).toBeTruthy()
  })

  it("checks files relative to the folder selected in the native picker", async () => {
    const picker = setup()
    const click = vi.spyOn(picker, "click")
    fireEvent.click(screen.getByRole("button", { name: messages.chooseFolder }))
    expect(click).toHaveBeenCalledOnce()
    fireEvent.change(picker, { target: { files: [] } })
    expect(screen.getByText(messages.folderHelp)).toBeTruthy()

    fireEvent.change(picker, {
      target: {
        files: [
          projectFile("my-project/docs/README.md", "![Image](/assets/pic.png)"),
          projectFile("my-project/assets/pic.png"),
        ],
      },
    })
    expect(await screen.findByText(messages.allValid)).toBeTruthy()
    expect(screen.getByText("my-project")).toBeTruthy()
    expect(screen.queryByRole("table")).toBeNull()
  })

  it("distinguishes a folder with no Markdown from Markdown with no local links", async () => {
    const picker = setup()
    fireEvent.change(picker, {
      target: { files: [projectFile("project/image.png")] },
    })
    expect(await screen.findByText(messages.noDocuments)).toBeTruthy()

    fireEvent.change(picker, {
      target: { files: [projectFile("project/README.md", "# Project")] },
    })
    expect(await screen.findByText(messages.noLinks)).toBeTruthy()
  })

  it("keeps the latest result when changing folders during an earlier scan", async () => {
    const picker = setup()
    const delayed = projectFile("old/README.md")
    let finishRead!: (text: string) => void
    vi.spyOn(delayed, "text").mockReturnValue(
      new Promise((resolve) => {
        finishRead = resolve
      })
    )
    fireEvent.change(picker, { target: { files: [delayed] } })
    expect(screen.getByRole("status").textContent).toBe("Checking old…")
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    await screen.findByText(messages.exampleFolder)
    await act(async () => finishRead("# Old file"))
    expect(screen.getByText(messages.exampleFolder)).toBeTruthy()
  })
})
