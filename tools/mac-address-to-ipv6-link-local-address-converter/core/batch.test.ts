import { expect, test } from "vitest"

import { convertMacBatch, serializeMacBatch } from "./batch"

test("preserves source line numbers, spelling, and duplicates while ignoring blank lines", () => {
  const input =
    " 00:11:22:33:44:55 \r\n \r\nbad MAC\nAA-BB-CC-DD-EE-FF\r0011.2233.4455\n00:11:22:33:44:55"
  expect(convertMacBatch(input, "")).toEqual([
    { line: 1, mac: "00:11:22:33:44:55", ipv6: "fe80::211:22ff:fe33:4455" },
    { line: 3, mac: "bad MAC", ipv6: null },
    { line: 4, mac: "AA-BB-CC-DD-EE-FF", ipv6: "fe80::a8bb:ccff:fedd:eeff" },
    { line: 5, mac: "0011.2233.4455", ipv6: "fe80::211:22ff:fe33:4455" },
    { line: 6, mac: "00:11:22:33:44:55", ipv6: "fe80::211:22ff:fe33:4455" },
  ])
})

test("writes only successful mappings with standard CSV escaping", () => {
  const rows = convertMacBatch(
    "invalid\n001122334455\n00-11-22-33-44-55",
    ' en,"0 '
  )
  expect(serializeMacBatch(rows)).toBe(
    "line,mac_address,ipv6_link_local\r\n" +
      '2,001122334455,"fe80::211:22ff:fe33:4455%en,""0"\r\n' +
      '3,00-11-22-33-44-55,"fe80::211:22ff:fe33:4455%en,""0"\r\n'
  )
  expect(serializeMacBatch(convertMacBatch("bad\n  ", ""))).toBe("")
})
