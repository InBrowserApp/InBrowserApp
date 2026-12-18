import { useId, useState, type Ref } from "react"
import type {
  HeightUnit,
  WeightUnit,
  Measurements,
  measure,
} from "@workspace/body-measurements"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

type Labels = Record<
  | "height"
  | "weight"
  | "feet"
  | "inches"
  | "weightUnit"
  | "heightUnit"
  | "heightError"
  | "weightError"
  | "feetError"
  | "inchesError",
  string
>

export function BodyMeasurementFields({
  input,
  set,
  measurements,
  messages: m,
  first,
}: {
  input: Measurements
  set: (value: Measurements) => void
  measurements: ReturnType<typeof measure>
  messages: Labels
  first?: Ref<HTMLInputElement>
}) {
  const id = useId()
  const [heightUnit, setHeight] = useState<HeightUnit>("cm")
  const [weightUnit, setWeight] = useState<WeightUnit>("kg")
  const { errors, showHeight, showWeight } = measurements
  const height = showHeight(heightUnit)
  const values = { ...height, weight: showWeight(weightUnit) }
  const feet = heightUnit === "ft"
  function field(key: "height" | "inches" | "weight") {
    const label = key === "height" && feet ? "feet" : key
    const unit =
      key === "weight" ? weightUnit : key === "height" ? heightUnit : "in"
    const err = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[label]}{" "}
          <bdi dir="ltr" className="sr-only">
            ({unit})
          </bdi>
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            ref={key === "height" ? first : undefined}
            inputMode={label === "feet" ? "numeric" : "decimal"}
            dir="ltr"
            autoComplete="off"
            className="h-11 min-w-0 font-mono md:text-base"
            value={values[key]}
            aria-invalid={!!err}
            aria-describedby={err ? id + key + "error" : undefined}
            onChange={(e) =>
              set(
                key === "weight"
                  ? { ...input, weight: e.currentTarget.value, weightUnit }
                  : {
                      ...input,
                      ...height,
                      [key]: e.currentTarget.value,
                      heightUnit,
                    }
              )
            }
          />
          {key !== "inches" && (
            <select
              dir="ltr"
              aria-label={key === "weight" ? m.weightUnit : m.heightUnit}
              className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              value={unit}
              onChange={(e) => {
                const next = e.currentTarget.value
                if (key === "weight") {
                  if (errors.weight) set({ ...input, weight: "" })
                  setWeight(next as WeightUnit)
                } else {
                  if (errors.height || errors.inches || !height.height)
                    set({ ...input, height: "", inches: "" })
                  setHeight(next as HeightUnit)
                }
              }}
            >
              {key === "weight" ? (
                <>
                  <option>kg</option>
                  <option>lb</option>
                </>
              ) : (
                <>
                  <option>cm</option>
                  <option>m</option>
                  <option value="ft">ft + in</option>
                </>
              )}
            </select>
          )}
        </div>
        {err && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[err]}
          </p>
        )}
      </div>
    )
  }
  return (
    <>
      {field("height")}
      {feet && field("inches")}
      {field("weight")}
    </>
  )
}
