import { useId, useMemo, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import {
  checkTree,
  example,
  formatConllu,
  fromTokens,
  getWords,
  parseConllu,
  setWord,
} from "./core/conllu"
import Diagram from "./diagram"

import type Messages from "./messages/en.json"

const EXAMPLE_TOKENS = "She reads books ."
const COMMON_RELATIONS = [
  "acl",
  "advmod",
  "amod",
  "case",
  "cc",
  "conj",
  "det",
  "nmod",
  "nsubj",
  "obj",
  "obl",
  "punct",
  "root",
]
type InputError = keyof Pick<
  typeof Messages.errors,
  "empty" | "badFormat" | "multiple"
>

export default function DependencyTreeEditor({
  messages,
}: Readonly<{ messages: typeof Messages }>) {
  const id = useId()
  const [tokens, setTokens] = useState("")
  const [conllu, setConllu] = useState("")
  const [sentence, setSentence] = useState(example)
  const [importError, setImportError] = useState<InputError | null>(null)
  const words = useMemo(() => getWords(sentence), [sentence])
  const issue = useMemo(() => checkTree(words), [words])

  function loadConllu() {
    const result = parseConllu(conllu)
    if ("error" in result) {
      setImportError(result.error)
      return
    }
    setImportError(null)
    setSentence(result.sentence)
    setTokens("")
  }

  function downloadConllu() {
    downloadBlob(
      new Blob([formatConllu(sentence)], { type: "text/plain;charset=utf-8" }),
      "dependency-tree.conllu"
    )
  }

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-5">
        <div className="grid gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={`${id}-tokens`} className="font-medium">
              {messages.tokens}
            </label>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setSentence(example)
                setTokens("")
              }}
            >
              {messages.example}
            </Button>
          </div>
          <form
            className="flex flex-wrap items-start gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              setSentence(fromTokens(tokens))
              setTokens("")
            }}
          >
            <Input
              id={`${id}-tokens`}
              dir="auto"
              className="min-w-0 flex-1 basis-48"
              value={tokens}
              placeholder={EXAMPLE_TOKENS}
              aria-describedby={`${id}-token-help`}
              onChange={(event) => setTokens(event.currentTarget.value)}
            />
            <Button type="submit" disabled={!tokens.trim()}>
              {messages.useTokens}
            </Button>
          </form>
          <p id={`${id}-token-help`} className="text-sm text-muted-foreground">
            {messages.tokenHelp}
          </p>
          <details className="rounded-lg border px-3 py-2.5">
            <summary className="cursor-pointer text-sm font-medium">
              {messages.import}
            </summary>
            <div className="mt-3 grid gap-2.5">
              <label htmlFor={`${id}-conllu`} className="text-sm font-medium">
                {messages.conllu}
              </label>
              <Textarea
                id={`${id}-conllu`}
                dir="ltr"
                rows={5}
                spellCheck={false}
                value={conllu}
                aria-describedby={`${id}-import-help`}
                aria-invalid={Boolean(importError)}
                className="field-sizing-fixed font-mono"
                onChange={(event) => {
                  setConllu(event.currentTarget.value)
                  setImportError(null)
                }}
              />
              <p
                id={`${id}-import-help`}
                role={importError ? "status" : undefined}
                className="text-sm text-muted-foreground"
              >
                {importError
                  ? messages.errors[importError]
                  : messages.importHelp}
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={loadConllu}
                className="justify-self-start"
              >
                <FileText data-icon="inline-start" aria-hidden="true" />
                {messages.load}
              </Button>
            </div>
          </details>
        </div>

        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="grid min-w-0 content-start gap-2.5">
            <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={issue !== null}
                onClick={downloadConllu}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {messages.export}
              </Button>
            </div>
            <table className="w-full table-fixed text-start text-sm">
              <thead>
                <tr className="border-b">
                  <th
                    scope="col"
                    className="w-[24%] px-1 py-2 text-start font-medium"
                  >
                    {messages.token}
                  </th>
                  <th
                    scope="col"
                    className="w-[34%] px-1 py-2 text-start font-medium"
                  >
                    {messages.head}
                  </th>
                  <th scope="col" className="px-1 py-2 text-start font-medium">
                    {messages.relation}
                  </th>
                </tr>
              </thead>
              <tbody>
                {words.map((word) => (
                  <tr key={word.id} className="border-b last:border-b-0">
                    <th
                      scope="row"
                      className="px-1 py-2 text-start font-normal wrap-break-word"
                    >
                      <bdi>
                        <span className="text-muted-foreground tabular-nums">
                          {word.id}
                        </span>{" "}
                        {word.form}
                      </bdi>
                    </th>
                    <td className="px-1 py-2">
                      <select
                        dir="ltr"
                        className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        value={word.head ?? ""}
                        aria-label={messages.headFor.replace(
                          "{token}",
                          `${word.id} ${word.form}`
                        )}
                        onChange={(event) => {
                          const value = event.currentTarget.value
                          const head = value === "" ? null : Number(value)
                          const relation =
                            head === 0
                              ? "root"
                              : word.relation === "root"
                                ? ""
                                : word.relation
                          setSentence((current) =>
                            setWord(current, word.id, head, relation)
                          )
                        }}
                      >
                        <option value="">{messages.chooseHead}</option>
                        <option value="0">{messages.root}</option>
                        {words
                          .filter((candidate) => candidate.id !== word.id)
                          .map((candidate) => (
                            <option key={candidate.id} value={candidate.id}>
                              {candidate.id} {candidate.form}
                            </option>
                          ))}
                      </select>
                    </td>
                    <td className="px-1 py-2">
                      <Input
                        dir="ltr"
                        list={`${id}-relations`}
                        className="min-w-0 px-1.5 font-mono"
                        value={word.relation}
                        placeholder={messages.relationPlaceholder}
                        aria-label={messages.relationFor.replace(
                          "{token}",
                          `${word.id} ${word.form}`
                        )}
                        onChange={(event) => {
                          const relation = event.currentTarget.value.trim()
                          setSentence((current) =>
                            setWord(current, word.id, word.head, relation)
                          )
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <datalist id={`${id}-relations`}>
              {COMMON_RELATIONS.map((relation) => (
                <option key={relation} value={relation} />
              ))}
            </datalist>
            <p role="status" className="text-sm text-muted-foreground">
              {issue && messages.errors[issue]}
            </p>
          </div>
          <Diagram words={words} messages={messages} />
        </div>
      </CardContent>
    </Card>
  )
}
