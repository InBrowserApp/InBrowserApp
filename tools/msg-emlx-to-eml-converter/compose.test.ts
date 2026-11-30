import PostalMime from "postal-mime"
import { expect, test, vi } from "vitest"
import { convertEmail } from "./convert"
import { readMsg } from "@workspace/email/msg"

vi.mock("@workspace/email/msg", () => ({ readMsg: vi.fn() }))

test("round-trips long subjects, structured names, and inline and attached filenames", async () => {
  const subject = "件名の保存と添付ファイルのテスト".repeat(3)
  const inlineName = "attachment-添付画像.png"
  const fileName = "inline-部門資料".repeat(8) + ".txt"
  const from = { name: "Foo <Operations> (EMEA)", address: "foo@example.test" }
  const to = { name: "Readers", address: "readers@example.test" }
  const messageId = "<original@example.test>"
  vi.mocked(readMsg).mockResolvedValue({
    email: {
      format: "MSG",
      subject,
      from: "",
      to: "",
      cc: "",
      bcc: "",
      date: "",
      html: '<p>Hello <img src="cid:example-image"></p>',
      text: "Hello",
      notices: [],
      attachments: [
        {
          name: inlineName,
          type: "image/png",
          bytes: Uint8Array.of(1, 2, 3),
          size: 3,
          kind: "inline",
          cid: "example-image",
        },
        {
          name: fileName,
          type: "text/plain",
          bytes: Uint8Array.of(4, 5),
          size: 2,
          kind: "attachment",
        },
      ],
    },
    envelope: { from, to: [to], cc: [], bcc: [], messageId },
  })
  const blob = await convertEmail(new File(["fixture"], "outlook.msg"))
  const raw = await blob.text()
  for (const word of raw.matchAll(/=\?UTF-8\?B\?[^?]+\?=/g))
    expect(word[0].length).toBeLessThanOrEqual(75)
  expect(raw).not.toMatch(/^(?:Date|Cc|Bcc):/m)
  const email = await PostalMime.parse(await blob.arrayBuffer())
  expect(email).toMatchObject({ subject, from, to: [to], messageId })
  expect(
    email.attachments.map(({ filename, disposition }) => [
      filename,
      disposition,
    ])
  ).toEqual([
    [inlineName, "inline"],
    [fileName, "attachment"],
  ])
})
