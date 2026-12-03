import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"
import LithophaneMaker from "./client"
import messages from "./messages/de.json"

const { run } = vi.hoisted(() => ({ run: vi.fn() }))

vi.mock("@workspace/ui/lib/use-worker-task", () => ({
  useWorkerTask: () => ({ run, cancel: vi.fn() }),
}))

vi.mock("./photo", () => ({
  drawBacklight: vi.fn(),
  readPhoto: async () => ({
    ratio: 4 / 3,
    grid: { columns: 2, rows: 2, brightness: Uint8Array.of(0, 128, 255, 255) },
  }),
}))

it("uses localized dimensions and thickness in the exported panel", async () => {
  const { container } = render(
    <LithophaneMaker messages={messages} lang="de" />
  )
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["photo"], "test.png", { type: "image/png" })] },
  })
  const minimum = await screen.findByRole("textbox", {
    name: messages.minThickness,
  })
  expect((minimum as HTMLInputElement).value).toBe("0,8")

  fireEvent.change(screen.getByRole("textbox", { name: messages.width }), {
    target: { value: "120,5" },
  })
  expect(
    (screen.getByRole("textbox", { name: messages.height }) as HTMLInputElement)
      .value
  ).toBe("90,375")
  fireEvent.change(
    screen.getByRole("textbox", { name: messages.maxThickness }),
    {
      target: { value: "3,2" },
    }
  )
  fireEvent.click(screen.getByRole("button", { name: messages.download }))

  expect(run).toHaveBeenCalledWith(
    expect.objectContaining({
      panel: { width: 120.5, height: 90.375, minimum: 0.8, maximum: 3.2 },
    }),
    expect.any(Function),
    expect.any(Function)
  )
})
