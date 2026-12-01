import { useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Braces, FileText, ListTree } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { ChoiceField } from "./components/fields"
import {
  ArticleFields,
  BreadcrumbFields,
  OrganizationFields,
} from "./components/template-fields"
import { generateMarkup } from "./core/markup"
import {
  emptyArticle,
  emptyCrumbs,
  emptyOrganization,
  sampleArticle,
  sampleCrumbs,
  sampleOrganization,
} from "./samples"

import type { CrumbRow } from "./components/template-fields"
import type { Draft, Template } from "./core/markup"
import type { Messages } from "./messages"

const templates = ["organization", "article", "breadcrumb"] as const

export default function JsonLdGenerator({ messages }: { messages: Messages }) {
  const [template, setTemplate] = useState<Template>("organization")
  const [format, setFormat] = useState<"json" | "html">("json")
  const [organization, setOrganization] = useState(emptyOrganization)
  const [article, setArticle] = useState(emptyArticle)
  const [crumbs, setCrumbs] = useState<CrumbRow[]>(() =>
    emptyCrumbs.map((item, index) => ({ ...item, id: index + 1 }))
  )
  const nextId = useRef(emptyCrumbs.length + 1)

  const draft: Draft =
    template === "organization"
      ? { template, fields: organization }
      : template === "article"
        ? { template, fields: article }
        : { template, fields: crumbs }
  const result = generateMarkup(draft)

  function loadSample() {
    if (template === "organization") {
      setOrganization(sampleOrganization)
    } else if (template === "article") {
      setArticle(sampleArticle)
    } else {
      setCrumbs(sampleCrumbs.map((item) => ({ ...item, id: nextId.current++ })))
    }
  }

  function addCrumb() {
    const item = { id: nextId.current++, name: "", url: "" }
    setCrumbs((items) => [...items, item])
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <ListTree
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.details}
          </h2>
          <Button type="button" variant="ghost" size="sm" onClick={loadSample}>
            <FileText aria-hidden="true" data-icon="inline-start" />
            {messages.useSample}
          </Button>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          <ChoiceField
            label={messages.template}
            options={templates}
            optionLabel={(option) => messages[option]}
            value={template}
            onChange={setTemplate}
          />
          {template === "organization" && (
            <OrganizationFields
              fields={organization}
              onChange={setOrganization}
              messages={messages}
            />
          )}
          {template === "article" && (
            <ArticleFields
              fields={article}
              onChange={setArticle}
              messages={messages}
            />
          )}
          {template === "breadcrumb" && (
            <BreadcrumbFields
              fields={crumbs}
              onChange={setCrumbs}
              onAdd={addCrumb}
              messages={messages}
            />
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>

      <ToolPanelCard className="min-w-0 lg:h-fit lg:self-start">
        <CardHeader className="border-b pb-4">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <Braces
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.output}
          </h2>
        </CardHeader>
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {(["json", "html"] as const).map((option) => (
                <Button
                  key={option}
                  type="button"
                  size="sm"
                  variant={option === format ? "secondary" : "ghost"}
                  aria-pressed={option === format}
                  onClick={() => setFormat(option)}
                >
                  {option === "json"
                    ? messages.jsonFormat
                    : messages.htmlFormat}
                </Button>
              ))}
            </div>
            <ToolCopyButton
              key={`${template}-${format}`}
              value={result.status === "ok" ? result[format] : ""}
              copyLabel={
                format === "json" ? messages.copyJson : messages.copyHtml
              }
              copiedLabel={messages.copied}
            />
          </div>
          {result.status === "ok" ? (
            <pre
              dir="ltr"
              className="max-h-112 overflow-auto rounded-lg border bg-muted/30 p-3 font-mono text-xs leading-5"
            >
              <code data-testid="markup-output">{result[format]}</code>
            </pre>
          ) : (
            <p
              role="status"
              className={cn(
                "text-sm",
                result.status === "empty"
                  ? "text-muted-foreground"
                  : "text-destructive"
              )}
            >
              {messages[result.status]}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
