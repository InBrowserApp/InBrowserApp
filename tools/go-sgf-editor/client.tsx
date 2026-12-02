import { useId, useMemo, useState } from "react"
import type { Vertex } from "@sabaki/go-board"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  RotateCcw,
} from "@workspace/ui/icons"
import { Board, coordinate } from "./board"
import { canPlay, getPosition } from "./core/position"
import {
  EXAMPLE_SGF,
  appendMove,
  lastPosition,
  newRecord,
  readRecord,
  updateComment,
  writeRecord,
} from "./core/record"
import type { GoRecord } from "./core/record"
import type { Messages } from "./messages"
import { SgfPanel } from "./sgf-panel"

export default function GoSgfEditor({ messages }: { messages: Messages }) {
  const [record, setRecord] = useState(() => newRecord(19))
  const [cursor, setCursor] = useState(0)
  const [newSize, setNewSize] = useState<number | null>(null)
  const [preferred, setPreferred] = useState<Record<number, number>>({})
  const [draft, setDraft] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [moveError, setMoveError] = useState(false)
  const sizeId = useId()
  const commentId = useId()

  const position = useMemo(() => getPosition(record, cursor), [record, cursor])
  const source = useMemo(() => writeRecord(record), [record])
  const node = record.nodes[cursor]!
  const next = preferred[cursor] ?? node.children[0]
  const boardSizes = Array.from(new Set([9, 13, 19, record.size])).sort(
    (a, b) => a - b
  )

  function navigate(id: number, tree = record) {
    const parent = tree.nodes[id]!.parent
    if (parent !== null)
      setPreferred((choices) => ({ ...choices, [parent]: id }))
    setCursor(id)
    setMoveError(false)
  }

  function load(next: GoRecord | null) {
    if (!next) {
      setFileError(messages.invalidSgf)
      return
    }
    setRecord(next)
    navigate(0, next)
    setPreferred({})
    setNewSize(null)
    setDraft(null)
    setFileError(null)
  }

  function play(point: Vertex | null) {
    if (point && !canPlay(position, point)) {
      setMoveError(true)
      return
    }
    const updated = appendMove(record, cursor, { color: position.turn, point })
    setRecord(updated.record)
    navigate(updated.cursor, updated.record)
  }

  async function open(file: File) {
    try {
      load(readRecord(await file.arrayBuffer()))
    } catch {
      setFileError(messages.fileError)
    }
  }

  const navigation = [
    {
      Icon: ChevronsLeft,
      title: messages.first,
      step: cursor === 0 ? undefined : 0,
    },
    {
      Icon: ChevronLeft,
      title: messages.previous,
      step: node.parent ?? undefined,
    },
    { Icon: ChevronRight, title: messages.next, step: next },
    {
      Icon: ChevronsRight,
      title: messages.end,
      step:
        next === undefined
          ? undefined
          : lastPosition(record, cursor, preferred),
    },
  ]

  return (
    <div className="grid min-w-0 gap-4 rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Label htmlFor={sizeId}>{messages.boardSize}</Label>
          <select
            id={sizeId}
            className="h-9 rounded-md border bg-background px-2 text-sm outline-offset-2"
            value={newSize ?? record.size}
            onChange={(event) => setNewSize(Number(event.target.value))}
          >
            {boardSizes.map((dimension) => (
              <option key={dimension} value={dimension}>
                {dimension} × {dimension}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => load(newRecord(newSize ?? record.size))}
          >
            <RotateCcw aria-hidden="true" />
            {messages.newGame}
          </Button>
        </div>
        <p
          className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
          aria-live="polite"
        >
          <span
            aria-hidden="true"
            className={
              position.turn === 1
                ? "size-3 rounded-full border border-slate-500 bg-slate-900"
                : "size-3 rounded-full border border-slate-400 bg-white"
            }
          />
          {messages.turn} ·{" "}
          <strong className="font-medium text-foreground">
            {position.turn === 1 ? messages.black : messages.white}
          </strong>
        </p>
      </div>

      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-6">
        <div className="mx-auto grid w-full max-w-[34rem] min-w-0 gap-3">
          <Board
            key={record.size}
            stones={position.board.signMap}
            selected={node.move?.point}
            messages={messages}
            onPlay={play}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1" dir="ltr">
              {navigation.map(({ Icon, title, step }) => (
                <Button
                  key={title}
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-10 sm:size-8"
                  aria-label={title}
                  title={title}
                  disabled={step === undefined}
                  onClick={() => navigate(step!)}
                >
                  <Icon aria-hidden="true" />
                </Button>
              ))}
            </div>
            <Button type="button" variant="outline" onClick={() => play(null)}>
              {messages.pass}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {messages.status.replace("{move}", String(position.ply))}
            {node.move?.point === null && ` · ${messages.pass}`}
          </p>
          {moveError && (
            <p role="alert" className="text-sm text-destructive">
              {messages.illegalMove}
            </p>
          )}
        </div>

        <div className="grid min-w-0 gap-4">
          <p className="text-sm text-muted-foreground">{messages.playHint}</p>
          {node.children.length > 1 && (
            <div className="grid gap-2 rounded-lg border bg-muted/25 p-3">
              <h2 className="text-sm font-semibold">{messages.variations}</h2>
              <div className="flex flex-wrap gap-2">
                {node.children.map((child, index) => {
                  const move = record.nodes[child]!.move
                  return (
                    <Button
                      key={child}
                      type="button"
                      variant={next === child ? "secondary" : "outline"}
                      size="sm"
                      aria-pressed={next === child}
                      onClick={() => navigate(child)}
                    >
                      {messages.branch.replace("{branch}", String(index + 1))}
                      {move && (
                        <>
                          {" "}
                          ·{" "}
                          <bdi>
                            {move.point
                              ? coordinate(move.point, record.size)
                              : messages.pass}
                          </bdi>
                        </>
                      )}
                    </Button>
                  )
                })}
              </div>
            </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor={commentId}>{messages.comment}</Label>
            <Textarea
              id={commentId}
              rows={3}
              className="field-sizing-fixed resize-y"
              placeholder={messages.commentPlaceholder}
              value={node.data.C?.[0] ?? ""}
              onChange={(event) =>
                setRecord(updateComment(record, cursor, event.target.value))
              }
            />
          </div>
          <SgfPanel
            messages={messages}
            source={source}
            draft={draft}
            error={fileError}
            onEdit={(value) => {
              setDraft(value)
              setFileError(null)
            }}
            onDiscard={() => {
              setDraft(null)
              setFileError(null)
            }}
            onLoad={(value) => load(readRecord(value))}
            onOpen={(file) => {
              void open(file)
            }}
            onExample={() => load(readRecord(EXAMPLE_SGF))}
          />
        </div>
      </div>
    </div>
  )
}
