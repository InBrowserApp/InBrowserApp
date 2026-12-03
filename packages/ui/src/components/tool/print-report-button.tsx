import { useEffect, useState, type ReactNode } from "react"
import { createPortal, flushSync } from "react-dom"

import { Button } from "@workspace/ui/components/ui/button"
import { Printer } from "@workspace/ui/icons"
import "@workspace/ui/styles/tool-print.css"

export function PrintReportButton({
  label,
  disabled,
  children,
}: {
  label: string
  disabled?: boolean
  children: ReactNode
}) {
  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    const finish = () => setPrinting(false)
    window.addEventListener("afterprint", finish)
    return () => window.removeEventListener("afterprint", finish)
  }, [])

  return (
    <>
      <Button
        type="button"
        variant="outline"
        disabled={disabled || printing}
        onClick={() => {
          flushSync(() => setPrinting(true))
          window.print()
        }}
      >
        <Printer data-icon="inline-start" aria-hidden="true" />
        {label}
      </Button>
      {printing &&
        createPortal(
          <article className="tool-print-report">{children}</article>,
          document.body
        )}
    </>
  )
}
