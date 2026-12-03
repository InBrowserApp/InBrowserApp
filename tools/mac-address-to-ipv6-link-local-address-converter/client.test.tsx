import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, test, vi } from "vitest"

import MacToIpv6LinkLocalClient from "./client"

import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  vi.restoreAllMocks()
})

describe("MacToIpv6LinkLocalClient", () => {
  test("renders the default example and derived IPv6 link-local address", () => {
    render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)

    const input = screen.getByLabelText(messages.macLabel) as HTMLInputElement

    expect(input.value).toBe("aa:bb:cc:dd:ee:ff")
    expect(screen.getByText("fe80::a8bb:ccff:fedd:eeff")).toBeTruthy()
  })

  test("updates the derived IPv6 address when the MAC input changes", () => {
    render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)

    const input = screen.getByLabelText(messages.macLabel) as HTMLInputElement
    fireEvent.change(input, {
      target: { value: "00:11:22:33:44:55" },
    })

    expect(screen.getByText("fe80::211:22ff:fe33:4455")).toBeTruthy()
  })

  test("appends a network interface suffix to the generated address", () => {
    render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)

    const networkInput = screen.getByLabelText(
      messages.networkInterfaceLabel
    ) as HTMLInputElement
    fireEvent.change(networkInput, { target: { value: "eth0" } })

    expect(screen.getByText("fe80::a8bb:ccff:fedd:eeff%eth0")).toBeTruthy()
  })

  test("shows an invalid state for malformed MAC input", () => {
    render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)

    const input = screen.getByLabelText(messages.macLabel) as HTMLInputElement
    fireEvent.change(input, { target: { value: "bad mac" } })

    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getAllByText(messages.invalidAddress).length).toBeGreaterThan(
      0
    )
    expect(
      screen.getByRole("button", { name: messages.copyLabel })
    ).toHaveProperty("disabled", true)
  })

  test("restores the stored MAC and network interface values from local storage", () => {
    window.localStorage.setItem(
      "tools:mac-address-to-ipv6-link-local-address-converter:mac",
      "00:11:22:33:44:55"
    )
    window.localStorage.setItem(
      "tools:mac-address-to-ipv6-link-local-address-converter:network-interface",
      "en0"
    )

    render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)

    const macInput = screen.getByLabelText(
      messages.macLabel
    ) as HTMLInputElement
    const networkInput = screen.getByLabelText(
      messages.networkInterfaceLabel
    ) as HTMLInputElement

    expect(macInput.value).toBe("00:11:22:33:44:55")
    expect(networkInput.value).toBe("en0")
    expect(screen.getByText("fe80::211:22ff:fe33:4455%en0")).toBeTruthy()
  })

  test("restores the legacy stored MAC and network interface values", () => {
    window.localStorage.setItem(
      "tools:mac-to-ipv6-link-local:mac",
      "00:11:22:33:44:55"
    )
    window.localStorage.setItem(
      "tools:mac-to-ipv6-link-local:network-interface",
      "en0"
    )

    render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)

    const macInput = screen.getByLabelText(
      messages.macLabel
    ) as HTMLInputElement
    const networkInput = screen.getByLabelText(
      messages.networkInterfaceLabel
    ) as HTMLInputElement

    expect(macInput.value).toBe("00:11:22:33:44:55")
    expect(networkInput.value).toBe("en0")
    expect(screen.getByText("fe80::211:22ff:fe33:4455%en0")).toBeTruthy()
  })
})

test.each([
  ["ar", "rtl"],
  ["he", "rtl"],
  ["en", "ltr"],
])("respects the mode selector direction for %s", (lang, direction) => {
  render(<MacToIpv6LinkLocalClient lang={lang} messages={messages} />)
  expect(screen.getByLabelText(messages.modeLabel).getAttribute("dir")).toBe(
    direction
  )
})

test("keeps single and batch input available while switching modes", () => {
  render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)
  fireEvent.change(screen.getByLabelText(messages.macLabel), {
    target: { value: "00:11:22:33:44:55" },
  })
  fireEvent.click(screen.getByRole("radio", { name: messages.batchMode }))
  expect(screen.getByText(messages.batchEmpty)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(messages.batchLabel), {
    target: { value: "AA-BB-CC-DD-EE-FF" },
  })
  fireEvent.click(screen.getByRole("radio", { name: messages.singleMode }))
  expect(screen.getByLabelText(messages.macLabel)).toHaveProperty(
    "value",
    "00:11:22:33:44:55"
  )
  fireEvent.click(screen.getByRole("radio", { name: messages.batchMode }))
  expect(screen.getByLabelText(messages.batchLabel)).toHaveProperty(
    "value",
    "AA-BB-CC-DD-EE-FF"
  )
})

test("shows invalid rows independently and offers an up-to-date CSV of valid rows", async () => {
  const createUrl = vi
    .spyOn(URL, "createObjectURL")
    .mockReturnValue("blob:batch")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined)
  render(<MacToIpv6LinkLocalClient lang="en" messages={messages} />)
  fireEvent.click(screen.getByRole("radio", { name: messages.batchMode }))
  fireEvent.change(screen.getByLabelText(messages.networkInterfaceLabel), {
    target: { value: "eth0" },
  })
  const input = screen.getByLabelText(messages.batchLabel)
  fireEvent.change(input, {
    target: { value: "00:11:22:33:44:55\n\ninvalid\nAA-BB-CC-DD-EE-FF" },
  })
  expect(screen.getByRole("status").textContent).toBe("2 of 3 converted")
  const rows = within(screen.getByRole("table")).getAllByRole("row")
  expect(within(rows[2]!).getByText(messages.invalidAddress)).toBeTruthy()
  expect(within(rows[2]!).getByText("3")).toBeTruthy()
  expect(screen.getByText("fe80::a8bb:ccff:fedd:eeff%eth0")).toBeTruthy()
  const link = await screen.findByRole("link", {
    name: messages.downloadCsvLabel,
  })
  expect(link.getAttribute("download")).toBe("mac-to-ipv6.csv")
  const download = createUrl.mock.lastCall?.[0]
  expect(download).toBeInstanceOf(Blob)
  expect(await (download as Blob).text()).toBe(
    "line,mac_address,ipv6_link_local\r\n" +
      "1,00:11:22:33:44:55,fe80::211:22ff:fe33:4455%eth0\r\n" +
      "4,AA-BB-CC-DD-EE-FF,fe80::a8bb:ccff:fedd:eeff%eth0\r\n"
  )
  fireEvent.change(input, { target: { value: "invalid" } })
  expect(
    screen.queryByRole("link", { name: messages.downloadCsvLabel })
  ).toBeNull()
  expect(screen.getByRole("status").textContent).toBe("0 of 1 converted")
})
