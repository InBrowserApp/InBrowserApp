export function sampleEmail() {
  const mime = [
    "From: Sam Rivera <sam@example.test>",
    "To: Avery Chen <avery@example.test>",
    "Subject: Trail survey follow-up",
    "Date: Wed, 17 Jun 2026 14:42:00 +0000",
    "MIME-Version: 1.0",
    'Content-Type: multipart/mixed; boundary="field-notes"',
    "",
    "--field-notes",
    "Content-Type: text/plain; charset=utf-8",
    "",
    "The boardwalk is open again. The survey notes are attached.",
    "--field-notes",
    'Content-Type: text/plain; name="survey-stops.txt"',
    'Content-Disposition: attachment; filename="survey-stops.txt"',
    "",
    "1. North entrance",
    "2. Boardwalk overlook",
    "3. Tide pools",
    "--field-notes--",
    "",
  ].join("\r\n")
  const length = new TextEncoder().encode(mime).byteLength
  return new File(
    [`${length}\n${mime}<plist version="1.0"><dict/></plist>`],
    "trail-survey.emlx"
  )
}
