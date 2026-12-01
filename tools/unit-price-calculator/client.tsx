import { useEffect, useId, useRef, useState } from "react"

import type { Decimal } from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus } from "@workspace/ui/icons"

import {
  categories,
  categoryUnits,
  compareOffers,
  PriceDecimal,
} from "./core/price"
import type { Category, Unit } from "./core/price"
import { OfferCard, selectClass } from "./offer-card"
import type { Messages, OfferDraft } from "./offer-card"

export type { Messages } from "./offer-card"

const maxOffers = 4

function exampleOffers(lang: string): Record<Category, OfferDraft[]> {
  const { format } = new Intl.NumberFormat(lang, { useGrouping: false })
  const pair = (items: [number, number, Unit][]) =>
    items.map(([price, size, unit], index) => ({
      id: index + 1,
      price: format(price),
      size: format(size),
      packs: format(1),
      unit,
    }))

  return {
    weight: pair([
      [3.6, 400, "g"],
      [5.4, 750, "g"],
    ]),
    volume: pair([
      [2.7, 500, "mL"],
      [4.3, 1, "L"],
    ]),
    count: pair([
      [3.6, 6, "item"],
      [5.4, 12, "item"],
    ]),
  }
}

function readDecimal(input: string, lang: string) {
  const parsed = parseDecimalText(input, lang)
  return parsed.kind === "valid" ? new PriceDecimal(parsed.value) : null
}

function readOffer(
  draft: OfferDraft,
  category: Category,
  lang: string,
  messages: Messages
) {
  const price = readDecimal(draft.price, lang)
  const size = readDecimal(draft.size, lang)
  const packs = readDecimal(draft.packs, lang)
  const invalidPrice = price === null || price.lt(0)
  const invalidSize =
    size === null || size.lte(0) || (category === "count" && !size.isInteger())
  const invalidPacks = packs === null || packs.lt(1) || !packs.isInteger()

  return {
    values:
      invalidPrice || invalidSize || invalidPacks
        ? null
        : { price, size, packs, unit: draft.unit },
    errors: {
      price:
        draft.price.trim() && invalidPrice ? messages.priceError : undefined,
      size:
        draft.size.trim() && invalidSize
          ? category === "count"
            ? messages.itemsError
            : messages.sizeError
          : undefined,
      packs:
        draft.packs.trim() && invalidPacks ? messages.packsError : undefined,
    },
  }
}

function formatUnitPrice(value: Decimal, lang: string) {
  if (!Number.isFinite(value.toNumber())) return value.toExponential(5)

  const useScientific =
    value.gte("1e18") || (!value.isZero() && value.lt("0.000001"))
  const money = new Intl.NumberFormat(
    lang,
    useScientific
      ? { notation: "scientific", maximumSignificantDigits: 6 }
      : { minimumFractionDigits: 2, maximumFractionDigits: 6 }
  )
  // Modern Intl accepts exact decimal text without a binary conversion.
  return (money.format as (value: number | string) => string)(value.toString())
}

function UnitPriceCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [category, setCategory] = useState<Category>("weight")
  const [offersByCategory, setOffersByCategory] = useState(() =>
    exampleOffers(lang)
  )
  const [basisByCategory, setBasisByCategory] = useState<
    Record<Category, Unit>
  >({
    weight: "100g",
    volume: "100mL",
    count: "item",
  })
  const [addedId, setAddedId] = useState<number | null>(null)
  const nextId = useRef(3)
  const newOfferPrice = useRef<HTMLInputElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (addedId !== null) newOfferPrice.current?.focus()
  }, [addedId])

  const offers = offersByCategory[category]
  const basis = basisByCategory[category]
  const integers = new Intl.NumberFormat(lang, { useGrouping: false })
  const hundred = integers.format(100)
  const labels: Record<Unit, string> = {
    g: "g",
    kg: "kg",
    oz: "oz",
    lb: "lb",
    "100g": `\u2066${hundred} g\u2069`,
    mL: "mL",
    L: "L",
    "100mL": `\u2066${hundred} mL\u2069`,
    flOzUs: messages.flOzUs,
    galUs: messages.galUs,
    flOzUk: messages.flOzUk,
    galUk: messages.galUk,
    item: messages.item,
  }
  const perUnit = messages.perUnit.replace("{unit}", labels[basis])
  const prepared = offers.map((draft) => ({
    draft,
    ...readOffer(draft, category, lang, messages),
  }))
  const results = compareOffers(
    prepared.map(({ values }) => values),
    basis
  )
  const tied = results.filter((result) => result?.lowest).length > 1
  const reachedLimit = offers.length >= maxOffers

  function updateOffers(update: (previous: OfferDraft[]) => OfferDraft[]) {
    setOffersByCategory((previous) => ({
      ...previous,
      [category]: update(previous[category]),
    }))
  }

  function addOffer() {
    if (reachedLimit) return

    const offerId = nextId.current++
    const draft = {
      id: offerId,
      price: "",
      size: "",
      packs: integers.format(1),
      unit: categoryUnits[category].input[0],
    }
    updateOffers((previous) => [...previous, draft])
    setAddedId(offerId)
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.compareBy}
          </legend>
          <div className="flex flex-wrap gap-2">
            {categories.map((option) => (
              <label
                key={option}
                className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm leading-snug has-checked:border-foreground/40 has-checked:bg-muted/60"
              >
                <input
                  type="radio"
                  name={id + "-category"}
                  className="size-4 shrink-0 accent-foreground"
                  checked={category === option}
                  onChange={() => setCategory(option)}
                />
                {messages[option]}
              </label>
            ))}
          </div>
        </fieldset>
        {category !== "count" && (
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={id + "-basis"}>{messages.pricePer}</Label>
            <select
              className={selectClass}
              id={id + "-basis"}
              value={basis}
              onChange={(event) => {
                const next = event.currentTarget.value as Unit
                setBasisByCategory((previous) => ({
                  ...previous,
                  [category]: next,
                }))
              }}
            >
              {categoryUnits[category].output.map((unit) => (
                <option value={unit} key={unit}>
                  {labels[unit]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="grid items-start gap-4 md:grid-cols-2">
        {prepared.map(({ draft, errors }, index) => {
          const number = integers.format(index + 1)
          const result = results[index]
          return (
            <OfferCard
              key={draft.id}
              draft={draft}
              category={category}
              messages={messages}
              name={messages.offer.replace("{number}", number)}
              labels={labels}
              errors={errors}
              amountRef={draft.id === addedId ? newOfferPrice : undefined}
              price={result ? formatUnitPrice(result.price, lang) : undefined}
              perUnit={perUnit}
              winner={
                result?.lowest
                  ? tied
                    ? messages.tied
                    : messages.lowest
                  : undefined
              }
              onChange={(change) =>
                updateOffers((previous) =>
                  previous.map((offer) =>
                    offer.id === draft.id ? { ...offer, ...change } : offer
                  )
                )
              }
              removeLabel={messages.removeOffer.replace("{number}", number)}
              onRemove={
                index < 2
                  ? undefined
                  : () => {
                      updateOffers((previous) =>
                        previous.filter((offer) => offer.id !== draft.id)
                      )
                      addButton.current?.focus()
                    }
              }
            />
          )
        })}
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-11 justify-self-start aria-disabled:opacity-50"
        aria-disabled={reachedLimit}
        ref={addButton}
        onClick={addOffer}
      >
        <Plus data-icon="inline-start" />
        {messages.addOffer}
      </Button>
    </div>
  )
}

export default UnitPriceCalculator
