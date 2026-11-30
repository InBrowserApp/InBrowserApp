import { writeVcards } from "@workspace/vcard"

export function sampleFiles() {
  const shared = {
    firstName: "Avery",
    lastName: "Chen",
    phone: "+1 415 555 0106",
    email: "avery@example.test",
  }
  return [
    new File(
      [
        writeVcards([
          shared,
          { firstName: "Sam", lastName: "Rivera", company: "Community Studio" },
        ]),
      ],
      "sample-phone-contacts.vcf",
      { type: "text/vcard" }
    ),
    new File(
      [
        writeVcards([
          shared,
          { firstName: "Noa", lastName: "Patel", email: "noa@example.test" },
        ]),
      ],
      "sample-work-contacts.vcf",
      { type: "text/vcard" }
    ),
  ]
}
