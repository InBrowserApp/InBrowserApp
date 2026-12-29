// @vitest-environment node

import { createZip } from "@workspace/archive/write-zip"
import { describe, expect, it } from "vitest"

import { openExport } from "./open-export"

const transcript = "2026-04-01, 08:00 - Alex: Hello!"
const textFile = (text: string, name: string) => new File([text], name)

async function zip(files: Record<string, string>, name = "export.zip") {
  const archive = await createZip(
    Object.entries(files).map(([path, text]) => ({
      path,
      file: textFile(text, path),
    })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([archive], name, { type: archive.type })
}

describe("openExport", () => {
  it("opens a text export and reports unrelated text", async () => {
    await expect(
      openExport(textFile(transcript, "Chat.txt"), "dayFirst")
    ).resolves.toMatchObject({
      messages: [{ text: "Hello!" }],
    })
    await expect(
      openExport(textFile("a grocery list", "Chat.txt"), "dayFirst")
    ).resolves.toBe("unrecognized")
  })

  it("prefers the nested iPhone transcript over unrelated text", async () => {
    const file = await zip({
      "other.txt": transcript.replace("Hello!", "wrong"),
      "chat/_chat.txt": transcript,
      "media.jpg": "",
    })
    await expect(openExport(file, "monthFirst")).resolves.toMatchObject({
      messages: [{ text: "Hello!" }],
    })
  })

  it("finds a recognizable Android transcript among other text files", async () => {
    const file = await zip(
      {
        "__MACOSX/Chat.txt": transcript.replace("Hello!", "ignored"),
        "._metadata.txt": transcript.replace("Hello!", "ignored"),
        "aa.txt": "x".repeat(100),
        "aaa.txt": "not a transcript",
        "WhatsApp Chat with Alex.TXT": transcript,
      },
      "export"
    )
    await expect(openExport(file, "monthFirst", 64)).resolves.toMatchObject({
      messages: [{ text: "Hello!" }],
    })
  })

  it.each([
    ["Conversación con Ana.zip", "chat/Conversación con Ana.TXT"],
    ["export.zip", "WhatsApp Chat with Alex.txt"],
  ])(
    "prefers the Android transcript in %s over a timestamped attachment",
    async (name, path) => {
      const file = await zip(
        {
          "export.txt": "read me",
          "DOC-20260323-WA0001.txt": transcript.replace("Hello!", "note"),
          [path]: transcript + "\nsecond line",
        },
        name
      )
      await expect(openExport(file, "dayFirst")).resolves.toMatchObject({
        messages: [{ text: "Hello!\nsecond line" }],
      })
      await expect(
        openExport(file, "dayFirst", transcript.length)
      ).rejects.toThrow(RangeError)
    }
  )

  it("matches the archive name when a second chat is attached", async () => {
    const chats = {
      "WhatsApp Chat with Alex.txt": transcript,
      "WhatsApp Chat with Bob.txt": transcript.replace("Hello!", "Bye!"),
    }
    const file = await zip(chats, "WhatsApp Chat with Bob.zip")
    await expect(openExport(file, "dayFirst")).resolves.toMatchObject({
      messages: [{ text: "Bye!" }],
    })
    await expect(openExport(await zip(chats), "dayFirst")).rejects.toThrow(
      /multiple/i
    )
  })

  it.each(["Chat de WhatsApp con María.txt", "WhatsApp Chat with Bob.txt"])(
    "does not guess between a Spanish export and %s in a renamed ZIP",
    async (path) => {
      const file = await zip({
        "Chat de WhatsApp con Ana.txt": transcript,
        [path]: transcript + " more",
      })
      await expect(openExport(file, "dayFirst")).rejects.toThrow(/multiple/i)
    }
  )

  it("rejects duplicate matching filenames in different folders", async () => {
    const file = await zip({
      "a/export.txt": transcript,
      "b/export.txt": transcript,
    })
    await expect(openExport(file, "dayFirst")).rejects.toThrow(/multiple/i)
  })

  it("matches a localized export before an attached English chat", async () => {
    const file = await zip(
      {
        "WhatsApp Chat with Alex.txt": transcript,
        "Conversación con Ana.txt": transcript + " Ana",
      },
      "Conversación con Ana.zip"
    )
    await expect(openExport(file, "dayFirst")).resolves.toMatchObject({
      messages: [{ text: "Hello! Ana" }],
    })
    await expect(
      openExport(file, "dayFirst", transcript.length)
    ).rejects.toThrow(RangeError)
  })

  it("distinguishes missing and unrecognized transcripts in ZIP files", async () => {
    await expect(
      openExport(await zip({ "image.jpg": "" }), "dayFirst")
    ).resolves.toBe("noTranscript")
    await expect(
      openExport(await zip({ "_chat.txt": "unrelated" }), "dayFirst")
    ).resolves.toBe("unrecognized")
  })

  it("checks the size of the entry that a duplicate path resolves to", async () => {
    const file = await zip({
      "_chat.txt": transcript,
      "./_chat.txt": transcript.repeat(10),
    })
    await expect(openExport(file, "dayFirst", 64)).rejects.toThrow(RangeError)
  })

  it("does not read a different file when a path would normalize twice", async () => {
    const file = await zip({
      "././_chat.txt": transcript,
      "_chat.txt": transcript.repeat(10),
    })
    await expect(openExport(file, "dayFirst", 64)).rejects.toThrow(RangeError)
  })

  it("rejects a broken ZIP so the viewer can offer a retry", async () => {
    await expect(
      openExport(textFile("broken ZIP", "chat.zip"), "dayFirst")
    ).rejects.toThrow(/format/i)
  })
})
