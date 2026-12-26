import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Check, FileText, Search, X } from "@workspace/ui/icons"
import { maxBytes, parseRules, testUrl } from "./core/rules"
import type english from "./messages/en.json"
export type Messages = typeof english

const defaultAgent = "Googlebot"
const sample = `User-agent: *
Disallow: /shop/
Allow: /shop/public/
Disallow: /*.pdf$

User-agent: Bingbot
Disallow: /drafts/`

export default function RobotsTxtTester({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const importer = useTextFileImport()
  const [source, setSource] = useState("")
  const [url, setUrl] = useState("")
  const [agent, setAgent] = useState(defaultAgent)
  const [issue, setIssue] = useState<"fileError" | "large">()
  const file = useMemo(() => parseRules(source), [source])
  const result = testUrl(file, url, agent)
  const error = result.error
  function replace(text: string) {
    importer.cancel()
    setIssue(undefined)
    setSource(text)
  }
  function load(example: boolean) {
    replace(example ? sample : "")
    setAgent(defaultAgent)
    setUrl(example ? "/shop/public/catalog" : "")
  }
  return (
    <section
      data-tool="robots-txt-tester"
      className="grid min-w-0 gap-4 wrap-anywhere lg:grid-cols-2"
    >
      <ToolPanelCard className="min-w-0">
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-semibold" htmlFor={id + "source"}>
              {m.source}
            </label>
            <div className="flex flex-wrap gap-2">
              <ToolOpenTextFile
                accept=".txt,text/plain"
                label={m.open}
                size="sm"
                onFile={(file) => {
                  if (file.size > maxBytes) {
                    importer.cancel()
                    setIssue("large")
                    return
                  }
                  void importer.read(file, replace, () => setIssue("fileError"))
                }}
              />
              <Button size="sm" variant="outline" onClick={() => load(true)}>
                <FileText aria-hidden="true" />
                {m.example}
              </Button>
            </div>
          </div>
          {issue && (
            <p className="text-sm text-destructive" role="alert">
              {m[issue]}
            </p>
          )}
          <Textarea
            id={id + "source"}
            dir="ltr"
            className="field-sizing-fixed max-h-128 min-h-44 flex-1 resize-y font-mono text-sm leading-relaxed"
            rows={10}
            value={source}
            spellCheck={false}
            autoCapitalize="none"
            placeholder={m.paste}
            onChange={(e) => replace(e.currentTarget.value)}
            aria-invalid={error === "invalidSource" || error === "large"}
          />
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{m.privacy}</p>
            <Button
              variant="ghost"
              onClick={() => load(false)}
              disabled={!source && !url && !issue && agent === defaultAgent}
            >
              {m.clear}
            </Button>
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <ToolPanelCard className="min-w-0">
        <ToolPanelCardContent className="gap-4">
          <label className="grid gap-2 text-sm font-medium">
            {m.url}
            <Input
              value={url}
              dir="ltr"
              spellCheck={false}
              autoCapitalize="none"
              autoComplete="off"
              className="h-11 font-mono"
              placeholder="https://example.com/shop/item"
              aria-invalid={error === "invalidUrl"}
              onChange={(e) => setUrl(e.currentTarget.value)}
            />
          </label>
          <div className="grid gap-1.5">
            <label className="grid gap-2 text-sm font-medium">
              {m.agent}
              <Input
                dir="ltr"
                list={id + "agents"}
                value={agent}
                spellCheck={false}
                autoCapitalize="none"
                autoComplete="off"
                className="h-11 font-mono"
                aria-invalid={error === "invalidAgent"}
                aria-describedby={id + "hint"}
                onChange={(e) => setAgent(e.currentTarget.value)}
              />
            </label>
            <datalist id={id + "agents"}>
              {[defaultAgent, "Bingbot", "DuckDuckBot", "GPTBot", "*"].map(
                (name) => (
                  <option key={name} value={name} />
                )
              )}
            </datalist>
            <p id={id + "hint"} className="text-sm text-muted-foreground">
              {m.hint}
            </p>
          </div>
          <div
            role="status"
            className="grid gap-3 rounded-lg bg-muted/50 p-4 text-sm"
          >
            {result.error ? (
              <p
                className={
                  error === "empty"
                    ? "flex items-center gap-2 text-muted-foreground"
                    : "text-destructive"
                }
              >
                {error === "empty" && (
                  <Search className="size-4 shrink-0" aria-hidden="true" />
                )}
                {m[result.error]}
              </p>
            ) : (
              <>
                <p className="flex items-center gap-2 text-base font-semibold">
                  {result.rule?.allow === false ? (
                    <>
                      <X
                        aria-hidden="true"
                        className="size-5 shrink-0 text-destructive"
                      />
                      {m.blocked}
                    </>
                  ) : (
                    <>
                      <Check
                        aria-hidden="true"
                        className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      />
                      {m.allowed}
                    </>
                  )}
                </p>
                <dl className="grid gap-2">
                  <div>
                    <dt className="text-muted-foreground">{m.tested}</dt>
                    <dd dir="ltr" className="font-mono">
                      {result.path}
                    </dd>
                  </div>
                  {result.group && (
                    <div>
                      <dt className="text-muted-foreground">{m.group}</dt>
                      <dd dir="ltr" className="font-mono">
                        {result.group}
                      </dd>
                    </div>
                  )}
                  {result.rule && (
                    <div>
                      <dt className="text-muted-foreground">
                        {m.rule} ·{" "}
                        {m.line.replace("{n}", String(result.rule.line))}
                      </dt>
                      <dd dir="ltr" className="font-mono">
                        {result.rule.text}
                      </dd>
                    </div>
                  )}
                </dl>
                {!result.rule && <p>{m[result.reason]}</p>}
                {result.ignored && (
                  <p className="text-amber-800 dark:text-amber-300">
                    {m.ignored.replace("{n}", String(result.ignored))}
                  </p>
                )}
              </>
            )}
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>
    </section>
  )
}
