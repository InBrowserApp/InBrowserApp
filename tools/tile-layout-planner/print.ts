export function printLayout({
  title,
  language,
  details,
  preview,
  cutList,
}: {
  title: string
  language: string
  details: string[]
  preview: HTMLElement
  cutList: HTMLElement
}) {
  const popup = window.open("", "_blank")
  if (!popup) return false
  popup.opener = null
  const doc = popup.document
  doc.title = title
  doc.documentElement.lang = language
  doc.documentElement.dir = /^(ar|he)$/.test(language) ? "rtl" : "ltr"
  const style = doc.createElement("style")
  style.textContent = `
    @page { margin: 12mm; }
    body { color: #151515; font: 14px system-ui, sans-serif; max-width: 182mm; margin: auto; }
    h1 { font-size: 20px; margin: 0 0 2mm; }
    h2 { font-size: 16px; margin: 4mm 0 2mm; break-after: avoid; }
    p { margin: 0 0 4mm; }
    header, figure, section { break-inside: avoid; }
    header { break-after: avoid; }
    figure { margin: 0; }
    figure > div:last-child { display: flex; gap: 4mm; margin-top: 2mm; }
    figure > div:last-child i { display: inline-block; width: 10px; height: 10px; margin-inline-end: 1mm; border: 1px solid #777; print-color-adjust: exact; }
    figcaption { display: flex; flex-wrap: wrap; gap: 2mm; margin-bottom: 2mm; }
    figcaption > span { font-weight: 600; }
    figcaption svg { display: none; }
    figure > div > svg { display: block; width: 100%; height: auto; max-height: 135mm; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid #aaa; padding: 1.3mm 3mm; text-align: start; }
    tr { break-inside: avoid; }
    @media print { figure > div > svg { max-height: min(135mm, calc(100vh - 68mm)); } }
    @media screen { body { padding: 12mm; } }
  `
  doc.head.append(style)
  const header = doc.createElement("header")
  const heading = doc.createElement("h1")
  heading.textContent = title
  const summary = doc.createElement("p")
  details.forEach((detail, index) => {
    if (index > 0) summary.append(" · ")
    const phrase = doc.createElement("bdi")
    phrase.textContent = detail
    summary.append(phrase)
  })
  header.append(heading, summary)
  doc.body.append(
    header,
    doc.importNode(preview, true),
    doc.importNode(cutList, true)
  )
  popup.focus()
  popup.print()
  return true
}
