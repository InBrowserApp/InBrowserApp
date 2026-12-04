import { describe, expect, it } from "vitest"
import sample from "./assets/example.pcapng?url&inline"
import { readCapture } from "./capture"

function example() {
  return new Blob([
    Uint8Array.from(atob(sample.split(",")[1]!), (char) => char.charCodeAt(0)),
  ])
}

function block(
  type: number,
  length: number,
  little: boolean,
  fill: (view: DataView) => void
) {
  const data = new ArrayBuffer(length)
  const view = new DataView(data)
  view.setUint32(0, type, little)
  view.setUint32(4, length, little)
  view.setUint32(length - 4, length, little)
  fill(view)
  return data
}

function section(little: boolean, ticks: bigint, timeOffset: bigint) {
  const header = block(0x0a0d0d0a, 28, little, (view) => {
    view.setUint32(8, 0x1a2b3c4d, little)
    view.setUint16(12, 1, little)
    view.setBigInt64(16, -1n, little)
  })
  const iface = block(1, 44, little, (view) => {
    view.setUint16(8, 105, little)
    view.setUint16(16, 9, little)
    view.setUint16(18, 1, little)
    view.setUint8(20, 0x8a)
    view.setUint16(24, 14, little)
    view.setUint16(26, 8, little)
    view.setBigInt64(28, timeOffset, little)
  })
  const packet = block(6, 36, little, (view) => {
    view.setUint32(12, Number(ticks >> 32n), little)
    view.setUint32(16, Number(ticks & 0xffffffffn), little)
    view.setUint32(20, 4, little)
    view.setUint32(24, 90, little)
  })
  return [header, iface, packet]
}

function nanosecondPcap() {
  const data = new ArrayBuffer(44)
  const view = new DataView(data)
  view.setUint32(0, 0xa1b23c4d)
  view.setUint16(4, 2)
  view.setUint16(6, 4)
  view.setUint32(20, 101)
  view.setUint32(24, 1_700_000_000)
  view.setUint32(28, 123_456_789)
  view.setUint32(32, 4)
  view.setUint32(36, 128)
  return new Blob([data])
}

describe("packet captures", () => {
  it("reads IPv4 and IPv6 and combines both directions of a conversation", async () => {
    const capture = await readCapture(example())
    expect(capture).toMatchObject({
      format: "PCAPNG",
      interfaces: 1,
      limited: false,
    })
    expect(capture.packets).toHaveLength(50)
    expect(capture.packets[0]).toMatchObject({
      protocol: "ARP",
      source: "192.0.2.12",
      destination: "192.0.2.1",
    })
    expect(capture.conversations).toContainEqual({
      protocol: "UDP",
      first: "[2001:db8:2::28]:443",
      second: "[2001:db8::12]:50930",
      packets: 8,
      bytes: 600,
    })
  })

  it("handles section byte order, binary tick resolution, signed offsets and timestamp words", async () => {
    const capture = await readCapture(
      new Blob([
        ...section(true, 0x100000400n, -1n),
        ...section(false, 512n, 2n),
      ])
    )
    expect(capture.interfaces).toBe(2)
    expect(
      capture.packets.map(({ time, length, protocol }) => [
        time,
        length,
        protocol,
      ])
    ).toEqual([
      [4_194_304_000_000_000n, 90, null],
      [2_500_000_000n, 90, null],
    ])
  })

  it("keeps nanoseconds and the original length in big-endian PCAP", async () => {
    const capture = await readCapture(nanosecondPcap())
    expect(capture.firstTimestamp).toBe(1_700_000_000_123_456_789n)
    expect(capture.packets[0]?.length).toBe(128)
  })

  it("reports partial results only when more packets remain and rejects truncated blocks", async () => {
    const file = example()
    expect(await readCapture(file, 1)).toMatchObject({
      limited: true,
      packets: [{ number: 1 }],
    })
    expect((await readCapture(file, 50)).limited).toBe(false)
    await expect(readCapture(file.slice(0, file.size - 5))).rejects.toThrow(
      /capture|block/i
    )
  })
})
