import { useState } from "react"
import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Printer } from "@workspace/ui/icons"
import { PAPERS, printSheet, type Rect, type Size } from "../core/layout"
import { photoJpeg, sheetJpeg, sheetPdf } from "../export"
import type { Messages } from "../messages"
import { SheetPreview } from "./sheet-preview"
import { SizeSelect } from "./size-select"

const PAPER_OPTIONS = [
  [
    "photo",
    <bdo key="photo" dir="ltr">
      4 × 6 in
    </bdo>,
  ],
  ["a4", "A4"],
  [
    "letter",
    <bdo key="letter" dir="ltr">
      US Letter (8.5 × 11 in)
    </bdo>,
  ],
] as const

export function PrintPanel({
  crop,
  source,
  photoSize,
  filename,
  messages: m,
  exporting,
  formatCount,
  onDownload,
}: {
  crop?: Rect
  source: LoadedImageSource
  photoSize: Size
  filename: string
  messages: Messages
  exporting: boolean
  formatCount: (count: number) => string
  onDownload: (create: () => Promise<Blob>, filename: string) => Promise<void>
}) {
  const [preset, setPreset] = useState<keyof typeof PAPERS>("photo")
  const paper = PAPERS[preset]
  const copies = crop ? printSheet(photoSize, paper) : []

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <h2 className="flex items-center gap-2 font-semibold">
          <Printer
            className="size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          {m.printSheet}
        </h2>
        <SizeSelect
          label={m.paperSize}
          value={preset}
          onChange={setPreset}
          options={PAPER_OPTIONS}
        />
        {crop &&
          (copies.length > 0 ? (
            <>
              <SheetPreview
                source={source}
                crop={crop}
                paper={paper}
                photos={copies}
              />
              <div className="grid gap-1 text-sm">
                <p>
                  {m.sheetCount.replace(
                    "{count}",
                    `\u2068${formatCount(copies.length)}\u2069`
                  )}
                </p>
                <p className="text-muted-foreground">{m.printHelp}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  disabled={exporting}
                  onClick={() =>
                    void onDownload(
                      async () =>
                        sheetPdf(
                          await photoJpeg(source, crop, photoSize),
                          paper,
                          copies
                        ),
                      `${filename}-print-sheet.pdf`
                    )
                  }
                  className="h-auto min-h-11 flex-1 whitespace-normal sm:min-h-9"
                >
                  <Download aria-hidden="true" /> {m.downloadPdf}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={exporting}
                  onClick={() =>
                    void onDownload(
                      () => sheetJpeg(source, crop, paper, copies),
                      `${filename}-print-sheet.jpg`
                    )
                  }
                  className="h-auto min-h-11 flex-1 whitespace-normal sm:min-h-9"
                >
                  {m.downloadSheetJpg}
                </Button>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.noFit}</p>
          ))}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
