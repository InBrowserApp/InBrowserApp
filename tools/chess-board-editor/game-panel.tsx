import { Fragment, useEffect, useId, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Download, RotateCcw, Upload } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Game } from "./core/game"
import type { Messages } from "./messages"

type Props = {
  messages: Messages
  game: Game
  cursor: number
  pgn: string
  error: string | null
  onNavigate: (cursor: number) => void
  onPgn: (pgn: string) => void
  onLoad: () => void
  onOpen: (file: File) => void
  onExample: () => void
  onReset: () => void
}

export function GamePanel({
  messages,
  game,
  cursor,
  pgn,
  error,
  onNavigate,
  onPgn,
  onLoad,
  onOpen,
  onExample,
  onReset,
}: Props) {
  const pgnId = useId()
  const filePicker = useRef<HTMLInputElement>(null)
  const moveList = useRef<HTMLDivElement>(null)
  const pending = pgn !== game.source

  useEffect(() => {
    const list = moveList.current
    if (!list) return
    const current = list.querySelector<HTMLElement>('[aria-current="step"]')
    const first = current
      ? current.offsetTop + current.offsetHeight - list.clientHeight
      : 0
    list.scrollTop = Math.max(
      first,
      Math.min(list.scrollTop, current?.offsetTop ?? 0)
    )
  }, [cursor, game.moves.length])

  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">{messages.moveList}</h2>
        <Button type="button" size="sm" variant="ghost" onClick={onReset}>
          <RotateCcw aria-hidden="true" />
          {messages.newGame}
        </Button>
      </div>
      <div className="min-h-20 rounded-lg border bg-muted/25 p-2">
        {game.moves.length === 0 ? (
          <p className="px-1.5 py-2 text-sm text-muted-foreground">
            {messages.recordHint}
          </p>
        ) : (
          <div
            ref={moveList}
            dir="ltr"
            className="relative grid max-h-40 grid-cols-[2.25rem_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1 overflow-y-auto font-mono text-sm"
          >
            {game.moves.map((move, index) => {
              const white = move.color === "w"
              const number = move.before.split(" ")[5]
              const active = cursor === index + 1
              return (
                <Fragment key={index}>
                  {(white || index === 0) && (
                    <span className="pl-1.5 text-xs text-muted-foreground">
                      {number}.
                    </span>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant={active ? "secondary" : "ghost"}
                    className={
                      white
                        ? "col-start-2 justify-start"
                        : "col-start-3 justify-start"
                    }
                    aria-current={active ? "step" : undefined}
                    aria-label={`${number}${white ? "." : "..."} ${move.san}`}
                    onClick={() => onNavigate(index + 1)}
                  >
                    {move.san}
                  </Button>
                </Fragment>
              )
            })}
          </div>
        )}
      </div>

      <form
        className="grid gap-2.5 border-t pt-4"
        onSubmit={(event) => {
          event.preventDefault()
          onLoad()
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={pgnId}>PGN</Label>
          <div className="flex flex-wrap gap-1">
            <Button type="button" size="sm" variant="ghost" onClick={onExample}>
              {messages.example}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => filePicker.current?.click()}
            >
              <Upload aria-hidden="true" />
              {messages.openPgn}
            </Button>
            <input
              ref={filePicker}
              type="file"
              accept=".pgn,.txt,text/plain,application/x-chess-pgn"
              hidden
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                if (file) onOpen(file)
                event.currentTarget.value = ""
              }}
            />
          </div>
        </div>
        <Textarea
          id={pgnId}
          dir="ltr"
          rows={5}
          spellCheck={false}
          className="min-h-28 resize-y font-mono text-xs"
          aria-describedby={`${pgnId}-hint`}
          value={pgn}
          onChange={(event) => onPgn(event.target.value)}
        />
        <p id={`${pgnId}-hint`} className="text-xs text-muted-foreground">
          {messages.pgnHint}
        </p>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            type="submit"
            size="sm"
            variant={pending ? "default" : "outline"}
          >
            {messages.loadPgn}
          </Button>
          <ToolCopyButton
            value={game.source}
            copyLabel={messages.copyPgn}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            disabled={pending}
          />
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={pending}
            onClick={() =>
              downloadBlob(
                new Blob([game.source], { type: "application/x-chess-pgn" }),
                "game.pgn"
              )
            }
          >
            <Download aria-hidden="true" />
            {messages.downloadPgn}
          </Button>
        </div>
      </form>
    </div>
  )
}
