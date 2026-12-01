import { useId, useState } from "react"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"

import {
  calculateSolution,
  concentrationUnits,
  volumeUnits,
  type Mode,
  type Values,
} from "./core/solution"
import type { Messages } from "./types"

const defaults = {
  stock: "1",
  concentrationUnit: "mol/L",
  volumeUnit: "mL",
} as const
const numericClass = "min-h-10 font-mono"
const unitClass =
  "h-10 w-full rounded-lg border border-input bg-background px-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"

export default function SolutionCalculator({
  lang,
  messages,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [mode, setMode] = useState<Mode>("prepare")
  const [forms, setForms] = useState<Record<Mode, Values>>(() => {
    const format = new Intl.NumberFormat(lang, { useGrouping: false })
    const prepare = {
      ...defaults,
      target: format.format(0.1),
      molarMass: format.format(58.44),
      volume: "250",
    }
    return { prepare, dilute: { ...prepare, volume: "100" } }
  })
  const values = forms[mode]
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 10 })
  const result = calculateSolution(mode, values, lang)

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setForms((previous) => ({
      ...previous,
      [mode]: { ...previous[mode], [key]: value },
    }))
  }

  const quantityFields =
    mode === "dilute"
      ? (["stock", "target", "volume"] as const)
      : concentrationUnits[values.concentrationUnit].molar
        ? (["target", "volume", "molarMass"] as const)
        : (["target", "volume"] as const)

  return (
    <Card className="min-w-0">
      <CardContent>
        <Tabs
          value={mode}
          dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
          onValueChange={(value) =>
            setMode(value === "dilute" ? "dilute" : "prepare")
          }
          className="gap-5"
        >
          <TabsList className="grid w-full max-w-md grid-cols-2 group-data-[orientation=horizontal]/tabs:h-auto">
            <TabsTrigger
              value="prepare"
              className="min-h-9 wrap-anywhere whitespace-normal"
            >
              {messages.prepare}
            </TabsTrigger>
            <TabsTrigger
              value="dilute"
              className="min-h-9 wrap-anywhere whitespace-normal"
            >
              {messages.dilute}
            </TabsTrigger>
          </TabsList>
          {(["prepare", "dilute"] as const).map((panel) => (
            <TabsContent
              key={panel}
              value={panel}
              className="min-w-0 gap-6 data-[state=active]:grid lg:grid-cols-2"
            >
              {mode === panel && (
                <>
                  <div className="grid min-w-0 content-start gap-4">
                    <div className="grid min-w-0 grid-cols-2 gap-3">
                      <label className="grid min-w-0 content-start gap-2 text-sm wrap-anywhere">
                        {messages.concentrationUnit}
                        <select
                          className={unitClass}
                          dir="ltr"
                          value={values.concentrationUnit}
                          onChange={(event) =>
                            update(
                              "concentrationUnit",
                              event.target.value as Values["concentrationUnit"]
                            )
                          }
                        >
                          {Object.keys(concentrationUnits).map((unit) => (
                            <option key={unit}>{unit}</option>
                          ))}
                        </select>
                      </label>
                      <label className="grid min-w-0 content-start gap-2 text-sm wrap-anywhere">
                        {messages.volumeUnit}
                        <select
                          className={unitClass}
                          dir="ltr"
                          value={values.volumeUnit}
                          onChange={(event) =>
                            update(
                              "volumeUnit",
                              event.target.value as Values["volumeUnit"]
                            )
                          }
                        >
                          {Object.keys(volumeUnits).map((unit) => (
                            <option key={unit}>{unit}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    {quantityFields.map((field) => (
                      <label
                        key={field}
                        className="grid min-w-0 gap-2 text-sm wrap-anywhere"
                      >
                        <span>
                          {messages[field]}
                          {field !== "molarMass" && (
                            <>
                              {" "}
                              <bdi>
                                (
                                {field === "volume"
                                  ? values.volumeUnit
                                  : values.concentrationUnit}
                                )
                              </bdi>
                            </>
                          )}
                        </span>
                        <Input
                          inputMode="decimal"
                          dir="ltr"
                          className={numericClass}
                          value={values[field]}
                          aria-invalid={
                            (result.status === "tooConcentrated" &&
                              field === "target") ||
                            undefined
                          }
                          aria-describedby={
                            result.status === "invalid" ||
                            (result.status === "tooConcentrated" &&
                              field === "target")
                              ? `${id}-status`
                              : undefined
                          }
                          onChange={(event) =>
                            update(field, event.target.value)
                          }
                        />
                      </label>
                    ))}
                  </div>

                  <section
                    aria-labelledby={`${id}-result`}
                    className="grid min-w-0 content-start gap-3"
                  >
                    <h2 id={`${id}-result`} className="text-base font-medium">
                      {mode === "prepare"
                        ? messages.solute
                        : messages.stockVolume}
                    </h2>
                    <div className="grid min-h-24 content-center gap-2 rounded-lg border bg-muted/35 p-3 wrap-anywhere">
                      {result.status === "ready" ? (
                        <>
                          <p className="font-mono text-xl font-medium">
                            <bdi>
                              {number.format(result.value)}{" "}
                              {mode === "prepare" ? "g" : values.volumeUnit}
                            </bdi>
                          </p>
                          {mode === "dilute" && (
                            <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                              <span>{messages.volume}</span>
                              <bdi className="font-mono">
                                {number.format(result.finalVolume)}{" "}
                                {values.volumeUnit}
                              </bdi>
                            </p>
                          )}
                        </>
                      ) : (
                        <p
                          id={`${id}-status`}
                          role="status"
                          className="text-sm text-muted-foreground"
                        >
                          {messages[result.status]}
                        </p>
                      )}
                    </div>
                    {result.status === "ready" && (
                      <p className="text-sm text-muted-foreground">
                        {mode === "prepare"
                          ? messages.prepareHint
                          : messages.diluteHint}
                      </p>
                    )}
                  </section>
                </>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
