export function sampleMailbox() {
  return new File(
    [
      `From lee@example.test Mon Jun 15 10:00:00 2026
Date: Mon, 15 Jun 2026 10:00:00 +0200
From: Lee <lee@example.test>
To: Ari <ari@example.test>, Tess <tess@example.test>
Subject: Museum visit, June 20
Message-ID: <visit@example.test>

Meet at the entrance.

From ari@example.test Mon Jun 15 10:15:00 2026
Date: Mon, 15 Jun 2026 10:15:00 +0200
From: Ari <ari@example.test>
To: Lee <lee@example.test>
Subject: Re: Museum visit, June 20
Message-ID: <reply@example.test>

See you there.
`,
    ],
    "museum.mbox"
  )
}
