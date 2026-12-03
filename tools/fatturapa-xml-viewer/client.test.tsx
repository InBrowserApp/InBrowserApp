// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import { exampleXml } from "./example"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("shows a sample, invokes print, and retains the valid file after a bad replacement", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const print = vi.spyOn(window, "print").mockImplementation(() => {})
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const button = await screen.findByRole("button", { name: m.print })
  expect(within(container).getByText("Officina Carta S.r.l.")).toBeTruthy()
  expect(within(container).getByText(m.bankTransfer)).toBeTruthy()
  fireEvent.click(button)
  expect(print).toHaveBeenCalledOnce()
  expect(
    document.body.querySelector(".fatturapa-print")?.textContent
  ).toContain("219.60 EUR")

  const input = container.querySelector("input[type=file]")!
  fireEvent.change(input, {
    target: { files: [new File(["signed"], "example.xml.p7m")] },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.unsupported)
  fireEvent.change(input, {
    target: { files: [new File(["<Invoice>"], "broken.xml")] },
  })
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  )
  expect(within(container).getByText("Officina Carta S.r.l.")).toBeTruthy()
})

it("selects which invoice to print from a batch", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [document] = exampleXml.match(
    /<FatturaElettronicaBody>[\s\S]*?<\/FatturaElettronicaBody>/g
  )!
  const credit = document!
    .replace("2026/041", "2026/042")
    .replace("TD01", "TD04")
    .replace("<ImportoTotaleDocumento>219.60</ImportoTotaleDocumento>", "")
    .replace(
      "</DatiRiepilogo>",
      "<EsigibilitaIVA>S</EsigibilitaIVA></DatiRiepilogo>"
    )
    .replace(
      "<ImportoPagamento>219.60</ImportoPagamento>",
      "<ImportoPagamento>180.00</ImportoPagamento>"
    )
  const xml = exampleXml.replace(
    "</p:FatturaElettronica>",
    credit + "</p:FatturaElettronica>"
  )
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [new File([xml], "batch.xml")] },
  })
  const select = await screen.findByRole("combobox", { name: m.chooseDocument })
  fireEvent.change(select, { target: { value: "1" } })
  expect(
    within(container).getByRole("heading", { name: `${m.creditNote} 2026/042` })
  ).toBeTruthy()
  expect(within(container).getByText(m.totalMissing)).toBeTruthy()
  expect(within(container).getByText(m.vatSplit)).toBeTruthy()
  expect(within(container).getByText("180.00 EUR")).toBeTruthy()
  const print = globalThis.document.querySelector(".fatturapa-print")
  expect(print?.textContent).toContain("2026/042")
  expect(print?.textContent).not.toContain("2026/041")
})
