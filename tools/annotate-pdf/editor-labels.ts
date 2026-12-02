import type { Messages } from "./types"

export function localizeEditor(container: HTMLElement, messages: Messages) {
  const labels: Record<string, Record<string, string>> = {
    "pdfjs-free-text2": {
      "aria-label": messages.text,
      "default-content": messages.typeNote,
    },
    "pdfjs-editor-highlight-editor": { "aria-label": messages.highlight },
    "pdfjs-editor-ink-editor": { "aria-label": messages.draw },
  }
  for (const type of ["freetext", "highlight", "ink"]) {
    labels[`pdfjs-editor-remove-${type}-button`] = {
      title: messages.delete,
      "aria-label": messages.delete,
    }
  }
  const selector = Object.keys(labels)
    .map((id) => `[data-l10n-id="${id}"]`)
    .join(",")
  const update = () => {
    for (const element of container.querySelectorAll<HTMLElement>(selector)) {
      for (const [name, value] of Object.entries(
        labels[element.dataset.l10nId!]!
      )) {
        if (element.getAttribute(name) !== value)
          element.setAttribute(name, value)
      }
    }
  }
  const observer = new MutationObserver(update)
  observer.observe(container, {
    childList: true,
    subtree: true,
    attributeFilter: ["data-l10n-id", "aria-label", "default-content", "title"],
  })
  update()
  return () => observer.disconnect()
}
