import { indexMbox, readMboxMessage } from "@workspace/email/mbox"
import { expect, test } from "vitest"
import { exportConversation, findConversations } from "./conversations"
import { sampleMailbox } from "./sample"

const envelope = "From - Sat Jan 1 12:30:00 2022\r\n"

function record(headers: string[], body: string) {
  return `${envelope}${headers.join("\r\n")}\r\n\r\n${body}\r\n\r\n`
}

test("links replies through folded references and missing ancestors, independently of subject", async () => {
  const records = [
    record(
      [
        "Subject: Project plan",
        "Message-ID: <reply@example.test>",
        "References: <missing@example.test>",
        " <intermediate@example.test>",
      ],
      "Project update"
    ),
    record(
      ["Subject: Project plan", "Message-ID: <independent@example.test>"],
      "An unrelated email"
    ),
    record(
      [
        "Subject: Renamed topic",
        "Message-ID: <other@example.test>",
        "In-Reply-To: <missing@example.test>",
      ],
      "Another reply with a new subject"
    ),
    record(
      [
        "Subject: New title",
        "Message-ID: <child@example.test>",
        "References: (Ignored (nested) \\) <independent@example.test>) <intermediate@example.test>",
      ],
      "Follow-up"
    ),
  ]
  const file = new File(records, "Inbox")
  const entries = await indexMbox(file, { threadHeaders: true })
  const groups = findConversations(entries)
  expect(groups[0]).toEqual([0, 2, 3])
  expect(groups[1]).toBeUndefined()
  expect(groups[2]).toBe(groups[0])
  expect(groups[3]).toBe(groups[0])
  const output = exportConversation(file, entries, groups[0]!)
  expect(output.count).toBe(3)
  expect(output.file.name).toBe("Inbox-conversation-1.mbox")
  expect(await output.file.text()).toBe(
    [records[0], records[2], records[3]].join("")
  )
})

test("duplicate copies alone are not a conversation and stay intact when there is a reply", async () => {
  const parent = record(
    ["Message-ID: <parent@example.test>", "In-Reply-To: <parent@example.test>"],
    "Original"
  )
  const copy = record(["Message-ID: <parent@example.test>"], "Another copy")
  const reply = record(["In-Reply-To: <parent@example.test>"], "Follow-up")
  const entries = await indexMbox(new File([parent, copy], "Archive.mbox"), {
    threadHeaders: true,
  })
  const duplicates = findConversations(entries)
  expect(duplicates[0]).toBeUndefined()
  expect(duplicates[1]).toBeUndefined()

  const archive = new File([parent, copy, reply], "Archive.mbox")
  const thread = await indexMbox(archive, { threadHeaders: true })
  const groups = findConversations(thread)
  expect(groups[0]).toEqual([0, 1, 2])
  const output = exportConversation(archive, thread, groups[0]!)
  expect(await output.file.text()).toBe(parent + copy + reply)
})

test("the sample conversation reopens with its original attachment", async () => {
  const file = sampleMailbox()
  const entries = await indexMbox(file, { threadHeaders: true })
  const groups = findConversations(entries)
  const { file: output, count } = exportConversation(file, entries, groups[0]!)
  expect(count).toBe(2)
  const reopened = await indexMbox(output)
  expect(reopened.map(({ subject }) => subject)).toEqual([
    "Field notes from the coast",
    "Tomorrow’s trail survey",
  ])
  const first = await readMboxMessage(output, reopened[0]!)
  expect(first.attachments[0]?.name).toBe("survey-stops.txt")
  expect(new TextDecoder().decode(first.attachments[0]?.bytes)).toContain(
    "Boardwalk overlook"
  )
})

test("preserves the physical padding after a byte-counted message", async () => {
  const body = `${envelope}Subject: Embedded envelope-like text\r\n\r\nBody\r\n`
  const parent = `${envelope}Subject: Parent\r\nMessage-ID: <parent@example.test>\r\nContent-Length: ${body.length}\r\n\r\n${body}\r\n`
  const independent = record(["Subject: Unrelated"], "Separate")
  const reply = record(
    ["Subject: Reply", "In-Reply-To: <parent@example.test>"],
    "Reply"
  )
  const file = new File([parent, independent, reply], "Archive.mbox")
  const entries = await indexMbox(file, { threadHeaders: true })
  const { file: output } = exportConversation(
    file,
    entries,
    findConversations(entries)[0]!
  )
  expect(await output.text()).toBe(parent + reply)
  const reopened = await indexMbox(output)
  expect(reopened.map(({ subject }) => subject)).toEqual(["Parent", "Reply"])
  expect(reopened[0]?.byteCounted).toBe(true)
})
