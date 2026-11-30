import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import {
  convertAnimation,
  type ConversionReply,
} from "@workspace/raster-image/animation-conversion"
import { afterEach, expect, test, vi } from "vitest"
import { animationConversionMessages } from "../../lib/animation-to-gif-messages"
import { AnimationConverter } from "./animation-converter"

vi.mock("@workspace/raster-image/animation-conversion", async (original) => ({
  ...(await original<
    typeof import("@workspace/raster-image/animation-conversion")
  >()),
  convertAnimation: vi.fn(),
}))

const convert = vi.mocked(convertAnimation)
const messages = animationConversionMessages("en")

afterEach(() => {
  cleanup()
  convert.mockReset()
})

function startConversion() {
  let resolve!: (reply: ConversionReply) => void
  const work = new Promise<ConversionReply>((settle) => {
    resolve = settle
  })
  convert.mockReturnValueOnce(work)
  const { container } = render(
    <AnimationConverter
      target="gif"
      format="apng"
      language="en"
      messages={messages}
    />
  )
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["input"], "sequence.apng")] },
  })
  const create = screen.getByRole("button", { name: messages.createAnimation })
  create.focus()
  fireEvent.click(create)
  const cancel = screen.getByRole("button", { name: messages.cancel })
  return { cancel, create, resolve }
}

test("the focused Create button stays in place through a conversion error", async () => {
  const { create, resolve } = startConversion()
  expect(create.getAttribute("aria-disabled")).toBe("true")
  expect(document.activeElement).toBe(create)
  fireEvent.click(create)
  expect(convert).toHaveBeenCalledTimes(1)
  await act(async () => resolve({ error: "invalid" }))
  expect(screen.getByRole("alert").textContent).toBe(messages.invalidApng)
  expect(create.getAttribute("aria-disabled")).toBe("false")
  expect(document.activeElement).toBe(create)
})

test.each(["cancellation", "completion"])(
  "focus returns to Create when Cancel disappears after %s",
  async (outcome) => {
    const { cancel, create, resolve } = startConversion()
    cancel.focus()
    if (outcome === "cancellation") {
      fireEvent.click(cancel)
      expect(convert.mock.calls[0]?.[3].aborted).toBe(true)
    } else {
      await act(async () => resolve({ error: "invalid" }))
    }
    expect(screen.queryByRole("button", { name: messages.cancel })).toBeNull()
    expect(document.activeElement).toBe(create)
  }
)

test("detects the actual source and applies a linked output format", async () => {
  convert.mockResolvedValueOnce({ error: "invalid" })
  const before = window.location.href
  window.history.replaceState(null, "", "?to=gif")
  try {
    const { container } = render(
      <AnimationConverter
        format="auto"
        language="en"
        copy={{
          outputFormat: "Convert to",
          invalidAnimation: "Choose an animation",
        }}
        targets={{
          apng: animationConversionMessages("en", "apng"),
          avif: animationConversionMessages("en", "avif"),
          gif: messages,
          webp: animationConversionMessages("en", "webp"),
        }}
      />
    )
    const file = new File(
      [Uint8Array.of(0, 0, 0, 16), "ftypavis", Uint8Array.of(0, 0, 0, 0)],
      "animation.bin"
    )
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file] },
    })
    const picker = await screen.findByRole<HTMLSelectElement>("combobox", {
      name: "Convert to",
    })
    expect(picker.value).toBe("gif")
    expect([...picker.options].map(({ value }) => value)).toEqual([
      "gif",
      "apng",
      "webp",
    ])

    const related = screen.getByRole("link", { name: "AVIF → APNG" })
    expect(fireEvent.click(related)).toBe(false)
    expect(picker.value).toBe("apng")
    expect(document.activeElement).toBe(picker)
    expect(screen.getByText(file.name)).toBeTruthy()
    const input = container.querySelector('input[type="file"]')!
    fireEvent.change(input, {
      target: {
        files: [
          new File(
            [Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10)],
            "sequence.png"
          ),
        ],
      },
    })
    const fallback = await screen.findByRole<HTMLSelectElement>("combobox", {
      name: "Convert to",
    })
    expect(fallback.value).toBe("avif")
    fireEvent.change(input, { target: { files: [file] } })
    const restored = await screen.findByRole<HTMLSelectElement>("combobox", {
      name: "Convert to",
    })
    expect(restored.value).toBe("apng")

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Create APNG" }))
    })
    expect(convert).toHaveBeenCalledWith(
      file,
      "avif",
      "apng",
      expect.any(AbortSignal),
      true
    )
  } finally {
    window.history.replaceState(null, "", before)
  }
})
