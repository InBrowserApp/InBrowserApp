export function sampleMailbox() {
  return new File(
    [
      `From sam@example.test Tue Jun 16 09:10:00 2026
Date: Tue, 16 Jun 2026 09:10:00 +0000
From: Sam Rivera <sam@example.test>
To: Avery Chen <avery@example.test>
Subject: Coastal trail survey
MIME-Version: 1.0
Content-Type: multipart/mixed; boundary="field-notes"

--field-notes
Content-Type: text/plain; charset=utf-8

Meet me at the north entrance at 9. The stops are in the attached list.
--field-notes
Content-Type: text/plain; name="survey-stops.txt"
Content-Disposition: attachment; filename="survey-stops.txt"

1. North entrance
2. Boardwalk overlook
3. Tide pools
--field-notes--

From avery@example.test Wed Jun 17 14:42:00 2026
Date: Wed, 17 Jun 2026 14:42:00 +0000
From: Avery Chen <avery@example.test>
To: Sam Rivera <sam@example.test>
Subject: Trail survey follow-up
Content-Type: text/plain; charset=utf-8

The boardwalk is open again. I added signs to the trail map.
`,
    ],
    "coastal-trail-sample.mbox",
    { type: "application/mbox" }
  )
}
