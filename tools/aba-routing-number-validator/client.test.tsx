import { afterEach, expect, test } from "vitest"
import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { checkRoutingNumber as check } from "./core/routing"
afterEach(cleanup)
test("keeps zeros and checks the 3-7-1 weighted sum", () => {
  for (const n of ["021000021", " 0210-0002-1 ", "０２１０ ０００２ １"])
    expect(check(n)).toEqual({ status: "pass", digits: "021000021" })
  expect(check("011000015").status).toBe("pass")
  expect(check("021000022").status).toBe("checksum")
})
test("rejects reserved and internal prefixes even when the checksum passes", () => {
  for (const n of ["130000006", "500000005", "900000003"])
    expect(check(n).status).toBe("prefix")
  expect(check("000000000").status).toBe("zeros")
})
test("never truncates extra characters or strips letters", () => {
  expect(check("  ").status).toBe("empty")
  for (const n of ["0210.0002.1", "02100002I", "021000021-", "-021000021"])
    expect(check(n).status).toBe("characters")
  expect(check("21000021")).toEqual({ status: "length", length: 8 })
  expect(check("0210000219").status).toBe("length")
})
test("shows progress then a length error on blur, and only offers copy for a pass", () => {
  render(<Client messages={m} />)
  const input = screen.getByRole("textbox")
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  click(m.example)
  screen.getByText(m.pass)
  screen.getByText("0210")
  screen.getByText("0002")
  screen.getByText(m.copy)
  change("0210-")
  screen.getByText("4 / 9")
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.blur(input)
  screen.getByText(m.length)
  change("0210-0002-")
  screen.getByText("8 / 9")
  change("0210-0002-1")
  screen.getByText(m.pass)
  change("0210000210")
  screen.getByText(m.length)
  change("021000022")
  screen.getByText(m.checksum)
  click(m.clear)
  expect(document.activeElement).toBe(input)
  expect(screen.queryByText(m.checksum)).toBeNull()
})

test("normalizes local keyboard digits without accepting enclosed numbers", () => {
  for (const n of ["٠٢١٠٠٠٠٢١", "۰۲۱۰۰۰۰۲۱", "०२१००००२१", "๐๒๑๐๐๐๐๒๑"])
    expect(check(n)).toEqual({ status: "pass", digits: "021000021" })
  expect(check("02100002①").status).toBe("characters")
})
