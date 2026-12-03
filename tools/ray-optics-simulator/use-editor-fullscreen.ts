import { useEffect, useRef, type FocusEvent, type KeyboardEvent } from "react"

import { useFullscreen } from "@workspace/ui/lib/use-fullscreen"

export function useEditorFullscreen() {
  const fullscreen = useFullscreen()
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const toggle = button.current
    if (fullscreen.active) {
      return () => toggle?.focus({ preventScroll: true })
    }
  }, [fullscreen.active])

  function wrapTab(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented) return
    const controls = event.currentTarget.querySelectorAll<
      HTMLElement | SVGElement
    >(
      "button:not([disabled]), select:not([disabled]), input:not([disabled]), svg [tabindex='0']"
    )
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const opposite = event.shiftKey ? last : first
      opposite?.focus()
    }
  }

  function keepFocus(event: FocusEvent<HTMLDivElement>) {
    if (
      fullscreen.active &&
      event.relatedTarget &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      button.current?.focus({ preventScroll: true })
    }
  }

  return { ...fullscreen, button, wrapTab, keepFocus }
}
