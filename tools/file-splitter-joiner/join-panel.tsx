import { useMemo, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download, FileCheck, Plus } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import { planJoin } from "./core/parts"
import type { PanelProps } from "./messages"

const emptySelection = { parts: [] as File[], addedCount: 0 }

export function JoinPanel({ lang, messages }: PanelProps) {
  const input = useRef<HTMLInputElement>(null)
  const choose = useRef<HTMLButtonElement>(null)
  const [{ parts, addedCount }, setSelection] = useState(emptySelection)
  const plan = useMemo(() => planJoin(parts), [parts])
  const canUndo =
    addedCount > 0 &&
    addedCount < parts.length &&
    plan?.kind !== "missingPart" &&
    plan?.kind !== "ready"
  const count = new Intl.NumberFormat(lang).format

  return (
    <div className="grid min-w-0 gap-4">
      <Card>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              ref={choose}
              onClick={() => input.current?.click()}
              className="min-h-11 sm:min-h-0"
            >
              <Plus data-icon="inline-start" />
              {parts.length ? messages.addParts : messages.chooseParts}
            </Button>
            {canUndo && (
              <Button
                type="button"
                variant="outline"
                className="min-h-11 sm:min-h-0"
                onClick={() => {
                  setSelection({
                    parts: parts.slice(0, -addedCount),
                    addedCount: 0,
                  })
                  choose.current?.focus()
                }}
              >
                {messages.undoAddition}
              </Button>
            )}
            {parts.length > 0 && (
              <Button
                type="button"
                variant="outline"
                className="min-h-11 sm:min-h-0"
                onClick={() => {
                  setSelection(emptySelection)
                  choose.current?.focus()
                }}
              >
                {messages.clearParts}
              </Button>
            )}
            <input
              type="file"
              multiple
              hidden
              ref={input}
              onChange={(event) => {
                const added = Array.from(event.currentTarget.files ?? [])
                event.currentTarget.value = ""
                if (added.length) {
                  setSelection((current) => ({
                    parts: [...current.parts, ...added],
                    addedCount: added.length,
                  }))
                }
              }}
            />
          </div>
          <p role="status" className="text-sm text-muted-foreground">
            {parts.length
              ? messages.selectedParts.replace("{count}", count(parts.length))
              : messages.joinHelp}
          </p>
          {plan && plan.kind !== "ready" && (
            <p role="alert" className="text-sm text-destructive">
              {"index" in plan
                ? messages[plan.kind].replace("{count}", count(plan.index))
                : messages[plan.kind]}
            </p>
          )}
        </CardContent>
      </Card>

      {plan?.kind === "ready" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="size-4" aria-hidden="true" />
              {messages.ready}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="grid gap-1">
              <p className="font-mono wrap-anywhere">
                <bdi>{plan.name}</bdi>
              </p>
              <p className="text-sm text-muted-foreground">
                <bdi>{fileSizeFormatter(lang)(plan.size)}</bdi>
              </p>
            </div>
            {!plan.totalKnown && (
              <p className="text-sm text-muted-foreground">
                {messages.checkFinalPart}
              </p>
            )}
            <Button
              type="button"
              className="min-h-11 justify-self-start sm:min-h-0"
              onClick={() => downloadBlob(new Blob(plan.files), plan.name)}
            >
              <Download data-icon="inline-start" />
              {messages.downloadJoined}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
