import { describe, expect, it } from "vitest"

import { readGitPatch } from "./patch"
import { sample } from "../sample"

function filesOf(source: string) {
  const result = readGitPatch(source)
  if (result.status !== "ok") throw new Error(JSON.stringify(result))
  return result.files
}

describe("readGitPatch", () => {
  it("shows a multi-file patch with a rename, old and new line numbers, and counts", () => {
    const files = filesOf(sample)
    expect(
      files.map(({ oldPath, newPath, kind, added, removed }) => ({
        oldPath,
        newPath,
        kind,
        added,
        removed,
      }))
    ).toEqual([
      {
        oldPath: "src/greeting.js",
        newPath: "src/greeting.js",
        kind: "modified",
        added: 2,
        removed: 1,
      },
      {
        oldPath: "README.md",
        newPath: "README.md",
        kind: "modified",
        added: 2,
        removed: 1,
      },
      {
        oldPath: "scripts/run.sh",
        newPath: "scripts/example.sh",
        kind: "renamed",
        added: 0,
        removed: 0,
      },
    ])
    expect(files[0]!.rows.slice(0, 5)).toEqual([
      { kind: "hunk", text: "@@ -1,4 +1,5 @@" },
      {
        kind: "context",
        text: "export function greet(name) {",
        oldLine: 1,
        newLine: 1,
      },
      {
        kind: "removed",
        text: '  return "Hello, " + name',
        oldLine: 2,
        newLine: undefined,
      },
      {
        kind: "added",
        text: '  const recipient = name.trim() || "there"',
        oldLine: undefined,
        newLine: 2,
      },
      {
        kind: "added",
        text: "  return `Hello, ${recipient}!`",
        oldLine: undefined,
        newLine: 3,
      },
    ])
  })

  it("reads quoted filenames, mode changes, and both Git binary formats", () => {
    const source = [
      'diff --git "a/caf\\303\\251.txt" "b/caf\\303\\251.txt"',
      "old mode 100644",
      "new mode 100755",
      "diff --git icon with spaces.bin icon with spaces.bin",
      "index 1234567..7654321 100644",
      "GIT binary patch",
      "literal 3",
      "KcmZQzW&W8m-~s>u",
      "",
      "diff --git a/icon2.bin b/icon2.bin",
      "Binary files a/icon2.bin and b/icon2.bin differ",
      "",
    ].join("\n")
    const files = filesOf(source)
    expect(files[0]).toMatchObject({
      oldPath: "café.txt",
      newPath: "café.txt",
      oldMode: "100644",
      newMode: "100755",
      rows: [],
    })
    expect(files[1]).toMatchObject({
      newPath: "icon with spaces.bin",
      binary: true,
      rows: [],
    })
    expect(files[2]).toMatchObject({
      newPath: "icon2.bin",
      binary: true,
      rows: [],
    })
  })

  it("keeps file-only create, delete and copy metadata", () => {
    const source = `diff --git a/empty b/empty
new file mode 100644
index 0000000..e69de29
diff --git a/out b/out
deleted file mode 100644
index e69de29..0000000
diff --git a/old b/copy
similarity index 100%
copy from old
copy to copy
`
    expect(filesOf(source).map((x) => [x.kind, x.newPath, x.oldPath])).toEqual([
      ["created", "empty", "empty"],
      ["deleted", "out", "out"],
      ["copied", "copy", "old"],
    ])
  })

  it("keeps real a/ and b/ directories in --no-prefix Git paths", () => {
    const source = [
      "diff --git a/source.txt b/source.txt",
      "similarity index 80%",
      "rename from a/source.txt",
      'rename to "b/sourc\\303\\251.txt"',
      "--- a/source.txt",
      '+++ "b/sourc\\303\\251.txt"',
      "@@ -1 +1 @@",
      "-old",
      "+new",
      "diff --git b/new.txt b/new.txt",
      "new file mode 100644",
      "--- /dev/null",
      "+++ b/new.txt",
      "@@ -0,0 +1 @@",
      "+new",
      "diff --git a/old.txt a/old.txt",
      "deleted file mode 100644",
      "--- a/old.txt",
      "+++ /dev/null",
      "@@ -1 +0,0 @@",
      "-old",
      "",
    ].join("\n")
    expect(
      filesOf(source).map((file) => [file.kind, file.oldPath, file.newPath])
    ).toEqual([
      ["renamed", "a/source.txt", "b/sourcé.txt"],
      ["created", undefined, "b/new.txt"],
      ["deleted", "a/old.txt", undefined],
    ])
  })

  it("reads generic unified diffs, file creation and deletion, and BOM + CRLF hunk-only text", () => {
    const files = filesOf(
      "--- /dev/null\n+++ new.txt\n@@ -0,0 +1 @@\n+new\n--- old.txt\n+++ /dev/null\n@@ -11 +10,0 @@\n-old\n"
    )
    expect(files[0]).toMatchObject({
      kind: "created",
      oldPath: undefined,
      newPath: "new.txt",
      rows: [
        { kind: "hunk", text: "@@ -0,0 +1 @@" },
        { kind: "added", newLine: 1, text: "new" },
      ],
    })
    expect(files[1]).toMatchObject({
      kind: "deleted",
      oldPath: "old.txt",
      newPath: undefined,
      rows: [
        { kind: "hunk", text: "@@ -11 +10,0 @@" },
        { kind: "removed", oldLine: 11, text: "old" },
      ],
    })
    expect(
      filesOf(
        "\uFEFF@@ -2 +2 @@ method\r\n-old\r\n+new\r\n\\ No newline at end of file\r\n"
      )[0]
    ).toMatchObject({
      oldPath: undefined,
      newPath: undefined,
      rows: [
        { kind: "hunk", text: "@@ -2 +2 @@ method" },
        { kind: "removed", oldLine: 2 },
        { kind: "added", newLine: 2 },
        { kind: "noNewline" },
      ],
    })
  })

  it("keeps LF as the patch line boundary", () => {
    const lines = filesOf(
      "@@ -1 +1 @@ first\n-old\n+new\u2028@@ -9 +9 @@\n@@ -10 +10 @@ second\n-a\n+b\n"
    )[0]!.rows
    expect(lines[2]).toMatchObject({ text: "new\u2028@@ -9 +9 @@" })
    expect(lines[3]).toEqual({ kind: "hunk", text: "@@ -10 +10 @@ second" })
  })

  it("ignores format-patch mail prose and custom signatures across a patch series", () => {
    const envelope =
      "From a12b0183456789abcdef123b456789abcdef0123 Mon Sep 17 00:00:00 2001"
    const first = `${envelope}
Subject: [PATCH 1/2] Something

--- original.txt
diff --cc unrelated.txt
index aaaaaa,bbbbbb..cccccc
---
 a.txt | 2 +-

diff --git a/a.txt b/a.txt
--- a/a.txt
+++ b/a.txt
@@ -1 +1 @@
-old
+new
--\x20
A custom Git signature
`
    const second = `${envelope}
Subject: [PATCH 2/2] No stat and no signature


diff --git a/b.txt b/b.txt
--- a/b.txt
+++ b/b.txt
@@ -1,2 +0,0 @@
---
--\x20
`
    const files = filesOf(first + second)
    expect(files.map((x) => x.newPath)).toEqual(["a.txt", "b.txt"])
    expect(
      files[1]!.rows
        .slice(1)
        .map((line) => line.kind === "removed" && line.text)
    ).toEqual(["--", "- "])
    expect(
      readGitPatch(envelope + "\nSubject: [PATCH 0/1] Cover letter\n")
    ).toEqual({ status: "empty" })
    expect(readGitPatch(envelope + "\n---")).toEqual({ status: "empty" })
  })

  it("rejects combined merge patches even without a text hunk", () => {
    expect(
      readGitPatch("diff --cc merge.txt\nindex 1a6d75d,80a3f32..d9d8070\n")
    ).toEqual({ status: "combined" })
    expect(readGitPatch("@@@ -1 -1 +1 @@@\n++resolved\n")).toEqual({
      status: "combined",
    })
  })

  it("explains invalid and empty input and identifies broken hunks by original line", () => {
    expect(readGitPatch("nothing to show")).toEqual({ status: "empty" })
    expect(readGitPatch("diff --cc unfinished")).toEqual({ status: "empty" })
    expect(readGitPatch("--- old.txt\n")).toEqual({ status: "invalid" })
    expect(readGitPatch("\n@@ broken\n-old\n+new\n")).toEqual({
      status: "invalidAtLine",
      line: 2,
    })
    expect(readGitPatch("@@ -1,2 +1,2 @@\n-old\n+new\n")).toEqual({
      status: "invalidAtLine",
      line: 1,
    })
    expect(readGitPatch("@@ -1 +9007199254740992 @@\n-old\n+new\n")).toEqual({
      status: "invalidAtLine",
      line: 1,
    })
  })
})
