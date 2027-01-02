import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

it("opens a single DeepSeek export and cancels reading when cleared", () => {
  const send = vi.fn()
  const terminate = vi.fn()
  vi.stubGlobal(
    "Worker",
    class {
      postMessage = send
      terminate = terminate
    }
  )
  try {
    const { container } = render(<Client lang="en" messages={messages} />)
    const input = container.querySelector("input")!
    expect(input.multiple).toBe(false)
    const file = new File([], "conversations.json")
    fireEvent.drop(input, { dataTransfer: { files: [file, file] } })
    expect(screen.getByRole("alert").textContent).toBe(messages.dropHint)
    expect(send).not.toHaveBeenCalled()
    fireEvent.change(input, { target: { files: [file] } })
    expect(send).toHaveBeenCalledWith({
      files: [file],
      labels: { user: messages.user, untitled: messages.untitled },
    })
    screen.getByText(messages.reading)
    fireEvent.click(screen.getByRole("button", { name: messages.clear }))
    expect(terminate).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: messages.chooseFile })
    )
    expect(screen.queryByText(messages.reading)).toBeNull()
  } finally {
    cleanup()
    vi.unstubAllGlobals()
  }
})
