import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Spade, Trash2, Undo2 } from "@workspace/ui/icons"
import { CardPicker, HandTable } from "./cards"
import {
  EMPTY,
  EXAMPLE_PBN,
  SEATS,
  VULNERABILITIES,
  assignCard,
  readPbn,
  writePbn,
} from "./core/deal"
import type { Card, Deal, Seat, Vulnerability } from "./core/deal"
import type { Messages } from "./messages"
import { PbnPanel } from "./pbn-panel"

const NATIVE_SELECT =
  "h-9 min-w-0 rounded-md border bg-background px-2 text-sm outline-offset-2"

export default function BridgeHandEditor({ messages }: { messages: Messages }) {
  const [history, setHistory] = useState([EMPTY])
  const [active, setActive] = useState<Seat>("N")
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [handFull, setHandFull] = useState(false)
  const dealerId = useId()
  const vulnerabilityId = useId()
  const deal = history.at(-1)!
  const pbn = writePbn(deal)

  function commit(next: Deal) {
    setHistory((past) =>
      writePbn(next).preview === writePbn(past.at(-1)!).preview
        ? past
        : [...past, next]
    )
    setHandFull(false)
  }

  function discardDraft() {
    setDraft(null)
    setError(null)
  }

  function load(source: string) {
    const next = readPbn(source)
    if (!next) {
      setDraft(source)
      setError(messages.invalidPbn)
      return
    }
    commit(next)
    discardDraft()
  }

  function chooseCard(card: Card) {
    const next = assignCard(deal, active, card)
    if (next) commit(next)
    else setHandFull(true)
  }

  async function open(file: File) {
    try {
      load(await file.text())
    } catch {
      setError(messages.fileError)
    }
  }

  return (
    <div className="grid min-w-0 gap-4 rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" onClick={() => load(EXAMPLE_PBN)}>
            <Spade aria-hidden="true" />
            {messages.example}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              commit(EMPTY)
              discardDraft()
            }}
          >
            <Trash2 aria-hidden="true" />
            {messages.clear}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={history.length === 1}
            onClick={() => {
              setHistory((past) => past.slice(0, -1))
              setHandFull(false)
            }}
          >
            <Undo2 aria-hidden="true" />
            {messages.undo}
          </Button>
        </div>
        <div className="flex min-w-0 flex-wrap items-end gap-3">
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={dealerId}>{messages.dealer}</Label>
            <select
              id={dealerId}
              className={NATIVE_SELECT}
              value={deal.dealer}
              onChange={(event) =>
                commit({
                  ...deal,
                  dealer: event.target.value as Deal["dealer"],
                })
              }
            >
              {SEATS.map((seat) => (
                <option key={seat} value={seat}>
                  {messages.seats[seat]}
                </option>
              ))}
              <option value="?">{messages.unspecified}</option>
            </select>
          </div>
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={vulnerabilityId}>{messages.vulnerability}</Label>
            <select
              id={vulnerabilityId}
              className={NATIVE_SELECT}
              value={deal.vulnerability}
              onChange={(event) =>
                commit({
                  ...deal,
                  vulnerability: event.target.value as Vulnerability,
                })
              }
            >
              {VULNERABILITIES.map((value) => (
                <option key={value} value={value}>
                  {messages.vulnerabilities[value]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-6">
        <HandTable
          messages={messages}
          deal={deal}
          active={active}
          onSelect={(seat) => {
            setActive(seat)
            setHandFull(false)
          }}
        />
        <div className="grid min-w-0 gap-4">
          <CardPicker
            messages={messages}
            deal={deal}
            active={active}
            onCard={chooseCard}
          />
          {handFull && (
            <p role="alert" className="text-sm text-destructive">
              {messages.handFull}
            </p>
          )}
          <PbnPanel
            messages={messages}
            preview={pbn.preview}
            source={pbn.file}
            draft={draft}
            error={error}
            onEdit={(value) => {
              setDraft(value)
              setError(null)
            }}
            onLoad={load}
            onDiscard={discardDraft}
            onOpen={(file) => {
              void open(file)
            }}
          />
        </div>
      </div>
    </div>
  )
}
