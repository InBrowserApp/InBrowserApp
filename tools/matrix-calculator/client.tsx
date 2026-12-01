import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { RotateCcw } from "@workspace/ui/icons"

import {
  calculateMatrix,
  operations,
  readMatrix,
  usesTwoMatrices,
} from "./core/matrix"
import type { MatrixProblem, Operation } from "./core/matrix"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const example = { matrixA: "1 2\n3 4", matrixB: "5 6\n7 8" }
type MatrixInput = keyof typeof example
type Outcome =
  | ReturnType<typeof calculateMatrix>
  | { kind: "inputError"; field: MatrixInput; problem: MatrixProblem }

function solve(
  inputs: typeof example,
  operation: Operation,
  lang: string
): Outcome {
  const left = readMatrix(inputs.matrixA, lang)
  if (left.kind !== "matrix")
    return { kind: "inputError", field: "matrixA", problem: left }
  if (!usesTwoMatrices(operation)) return calculateMatrix(left.value, operation)

  const right = readMatrix(inputs.matrixB, lang)
  if (right.kind !== "matrix")
    return { kind: "inputError", field: "matrixB", problem: right }
  return calculateMatrix(left.value, operation, right.value)
}

export default function MatrixCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [inputs, setInputs] = useState(example)
  const [operation, setOperation] = useState<Operation>("multiply")
  const [outcome, setOutcome] = useState<Outcome | null>(() =>
    solve(example, "multiply", lang)
  )
  const binary = usesTwoMatrices(operation)
  const copy =
    outcome?.kind === "matrix"
      ? outcome.values.map((row) => row.join("\t")).join("\n")
      : outcome?.kind === "scalar"
        ? outcome.value
        : ""

  function field(input: MatrixInput) {
    const problem =
      outcome?.kind === "inputError" && outcome.field === input
        ? outcome.problem
        : null
    const error =
      problem?.kind === "invalidCell"
        ? messages.invalidCell
            .replace("{row}", problem.row.toLocaleString(lang))
            .replace("{column}", problem.column.toLocaleString(lang))
        : problem
          ? messages[problem.kind]
          : null
    const key = id + "-" + input
    return (
      <div className="grid min-w-0 content-start gap-2">
        <Label htmlFor={key}>{messages[input]}</Label>
        <Textarea
          id={key}
          dir="ltr"
          className="field-sizing-fixed h-24 resize-y font-mono"
          value={inputs[input]}
          wrap="off"
          spellCheck={false}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? key + "-error" : id + "-hint"}
          onChange={(event) => {
            setInputs({ ...inputs, [input]: event.currentTarget.value })
            setOutcome(null)
          }}
        />
        {error && (
          <p
            id={key + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <form
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-6"
        onSubmit={(event) => {
          event.preventDefault()
          setOutcome(solve(inputs, operation, lang))
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "-operation"}>{messages.operation}</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInputs(example)
              setOutcome(solve(example, operation, lang))
            }}
          >
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            {messages.example}
          </Button>
        </div>
        <select
          id={id + "-operation"}
          className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-sm text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50"
          value={operation}
          onChange={(event) => {
            setOperation(event.currentTarget.value as Operation)
            setOutcome(null)
          }}
        >
          {operations.map((item) => (
            <option key={item} value={item}>
              {messages[item]}
            </option>
          ))}
        </select>
        <div className={binary ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
          {field("matrixA")}
          {binary && field("matrixB")}
        </div>
        <p id={id + "-hint"} className="text-sm text-muted-foreground">
          {messages.inputHint}
        </p>
        <Button type="submit" className="min-h-11 justify-self-start">
          {messages.calculate}
        </Button>
      </form>

      <section
        aria-labelledby={id + "-result"}
        className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id + "-result"} className="font-medium">
            {messages.result}
          </h2>
          {copy && (
            <ToolCopyButton
              value={copy}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <div aria-live="polite" className="min-w-0">
          {outcome?.kind === "matrix" ? (
            <div className="grid min-w-0 gap-2">
              <p className="text-sm text-muted-foreground">
                <bdi>
                  {outcome.values.length} × {outcome.values[0]!.length}
                </bdi>
              </p>
              <div className="min-w-0 overflow-x-auto">
                <div dir="ltr" className="flex w-max">
                  <span
                    aria-hidden="true"
                    className="w-2 border-y-2 border-s-2 border-foreground/40"
                  />
                  <table
                    aria-label={messages.result}
                    className="font-mono tabular-nums"
                  >
                    <tbody>
                      {outcome.values.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.map((value, columnIndex) => (
                            <td
                              key={columnIndex}
                              className="px-3 py-1 text-center whitespace-nowrap sm:px-4"
                            >
                              {value}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <span
                    aria-hidden="true"
                    className="w-2 border-y-2 border-e-2 border-foreground/40"
                  />
                </div>
              </div>
            </div>
          ) : outcome?.kind === "scalar" ? (
            <p className="font-heading text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums">
              <bdi dir="ltr">{outcome.value}</bdi>
            </p>
          ) : (
            <p
              className={
                outcome && outcome.kind !== "inputError"
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {outcome && outcome.kind !== "inputError"
                ? messages[outcome.kind]
                : messages.emptyResult}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
