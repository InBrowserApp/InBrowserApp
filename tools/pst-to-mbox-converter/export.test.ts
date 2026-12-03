// @vitest-environment node
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { expect, test } from "vitest"
import { indexMbox, readMboxMessage } from "@workspace/email/mbox"
import { openPst, pstSource } from "@workspace/email/pst"
import { exportFolder, listFolders } from "./export"
import type { Archive } from "./export"

function openFixture() {
  // Synthetic data generated with johnmcmillan/pst-writer at a6488b4.
  const bytes = gunzipSync(
    readFileSync(new URL("./fixtures/migration.pst.gz", import.meta.url))
  )
  let offset = 0
  return openPst(
    pstSource(new Blob([Uint8Array.from(bytes)]), (page) => {
      const data = Uint8Array.from(bytes.subarray(offset, offset + page.size))
      offset += page.size
      return data.buffer
    })
  )
}

test("exports the selected folder with UTF-8 mail, sent dates and attachments", async () => {
  const archive = await openFixture()
  const folders = listFolders(archive)
  expect(folders).toEqual([
    expect.objectContaining({
      label: expect.stringMatching(/^Inbox/),
      count: 2,
    }),
    expect.objectContaining({
      label: expect.stringMatching(/^Trips/),
      count: 1,
    }),
  ])
  const inbox = exportFolder(archive, folders[0]!.id)!
  expect(inbox).toMatchObject({
    filename: "Inbox.mbox",
    count: 2,
    partial: false,
  })
  const entries = await indexMbox(inbox.file, { threadHeaders: true })
  expect(entries.map((entry) => entry.subject)).toEqual([
    "Notes for the café meeting ☕",
    "Welcome",
  ])
  const [notes, welcome] = await Promise.all(
    entries.map((entry) => readMboxMessage(inbox.file, entry))
  )
  expect(notes!.date).toBe("Fri, 02 Oct 2026 14:29:00 +0000")
  expect(notes!.from).toContain("bob@example.com")
  expect(notes!.attachments[0]).toMatchObject({
    name: "notes.txt",
    bytes: new TextEncoder().encode("1. Coffee\n2. Agenda\n"),
  })
  expect(welcome!.html).toContain("<b>pst-writer</b>")
  expect(entries[1]?.messageId).toBe("<welcome@example.com>")
  const trips = exportFolder(archive, folders[1]!.id)!
  expect(trips).toMatchObject({ filename: "Trips.mbox", count: 1 })
  expect((await indexMbox(trips.file)).map((entry) => entry.subject)).toEqual([
    "Train tickets",
  ])
})

test("preserves the transport timestamp and reports content that could not be read", async () => {
  const archive = await openFixture()
  const folder = listFolders(archive)[0]!.id
  const withPartialMail: Archive = {
    ...archive,
    folderDetails: archive.folderDetails.map((folder) => ({
      ...folder,
      name: "Inbox: 2026.",
    })),
    readForExport(id) {
      const record = archive.readForExport(id)
      if (record.email.subject === "Welcome") throw new Error("unreadable")
      return {
        ...record,
        email: {
          ...record.email,
          attachments: [
            ...record.email.attachments,
            {
              name: "meeting.msg",
              type: "application/vnd.ms-outlook",
              size: null,
              kind: "nested",
            },
          ],
        },
        headers: [
          "Date: Tue, 01 Sep 2026 08:00:00 -0500",
          "References: <first@example.com>",
          "\t<second@example.com>",
        ].join("\r\n"),
      }
    },
  }
  const result = exportFolder(withPartialMail, folder)!
  expect(result).toMatchObject({
    count: 1,
    partial: true,
    filename: "Inbox_ 2026.mbox",
  })
  const [entry] = await indexMbox(result.file, { threadHeaders: true })
  expect(entry).toMatchObject({
    date: "Tue, 01 Sep 2026 13:00:00 +0000",
    replyIds: ["<first@example.com>", "<second@example.com>"],
  })
  expect(exportFolder(withPartialMail, -1)).toBeNull()
})
