import { Button } from "@workspace/ui/components/ui/button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { ArrowDown, ArrowUp, FileText, X } from "@workspace/ui/icons"

import type { NumberedRange } from "./batch"
import type Messages from "./messages/en.json"

export type FileEntry = {
  id: number
  file: File
} & ({ state: "reading" | "error" } | { state: "ready"; pages: number })

export function BatesFileList({
  files,
  ranges,
  messages,
  number,
  move,
  remove,
  busy,
}: {
  files: FileEntry[]
  ranges: NumberedRange[] | null
  messages: typeof Messages
  number: Intl.NumberFormat
  move: (id: number, direction: -1 | 1) => void
  remove: (id: number) => void
  busy: boolean
}) {
  return (
    <ToolPanelCard className="h-fit">
      <ToolPanelCardContent className="gap-2">
        <h2 className="text-sm font-medium">{messages.files}</h2>
        <ol className="divide-y rounded-lg border">
          {files.map((entry, index) => {
            const { file, id, state } = entry
            const range = ranges?.[index]
            return (
              <li
                key={id}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2 gap-y-1 px-3 py-2.5"
              >
                <FileText
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                />
                <div className="min-w-0 text-sm">
                  <p className="font-medium wrap-anywhere">
                    <bdi>{file.name}</bdi>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {state === "ready" ? (
                      messages.pageCount.replace(
                        "{count}",
                        number.format(entry.pages)
                      )
                    ) : state === "reading" ? (
                      messages.reading
                    ) : (
                      <span className="text-destructive">
                        {messages.badFile}
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex gap-0.5">
                  <Button
                    type="button"
                    size="icon-sm"
                    className="size-9 sm:size-8"
                    variant="ghost"
                    title={messages.up.replace("{name}", file.name)}
                    aria-label={messages.up.replace("{name}", file.name)}
                    disabled={busy || index === 0}
                    onClick={() => move(id, -1)}
                  >
                    <ArrowUp aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    className="size-9 sm:size-8"
                    variant="ghost"
                    title={messages.down.replace("{name}", file.name)}
                    aria-label={messages.down.replace("{name}", file.name)}
                    disabled={busy || index === files.length - 1}
                    onClick={() => move(id, 1)}
                  >
                    <ArrowDown aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    className="size-9 sm:size-8"
                    variant="ghost"
                    title={messages.remove.replace("{name}", file.name)}
                    aria-label={messages.remove.replace("{name}", file.name)}
                    disabled={busy}
                    onClick={() => remove(id)}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </div>
                {range && (
                  <p
                    dir="ltr"
                    className="col-span-2 col-start-2 font-mono text-xs rtl:text-right"
                  >
                    <bdi className="inline-block max-w-full wrap-anywhere">
                      {range.first}
                    </bdi>
                    {range.first !== range.last && (
                      <>
                        {" – "}
                        <bdi className="inline-block max-w-full wrap-anywhere">
                          {range.last}
                        </bdi>
                      </>
                    )}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
