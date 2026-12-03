export function exampleEmails() {
  const subjects = ["Project handover", "Re: Project handover"]
  const recipients = ["archive@example.com", "sender@example.com"]
  return subjects.map((subject, index) => {
    const lines = [
      "From: " + recipients[1 - index],
      "To: " + recipients[index],
      "Date: Thu, 03 Dec 2026 09:00:00 +0000",
      "Subject: " + subject,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "",
      index
        ? "Thanks, I've added it to the archive."
        : "The final documents are ready to file.",
      "",
    ]
    return new File([lines.join("\r\n")], `example-${index + 1}.eml`, {
      type: "message/rfc822",
    })
  })
}
