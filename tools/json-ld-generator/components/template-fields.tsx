import { useEffect, useId, useRef } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Plus, Trash2 } from "@workspace/ui/icons"

import { articleKinds, authorKinds, profileUrls } from "../core/markup"
import { ChoiceField, InputField } from "./fields"

import type { Article, Crumb, Organization } from "../core/markup"
import type { Messages } from "../messages"

type FieldsProps<T> = {
  fields: T
  onChange: (fields: T) => void
  messages: Messages
}

export function OrganizationFields({
  fields,
  onChange,
  messages,
}: FieldsProps<Organization>) {
  const profilesHint = useId()

  return (
    <>
      <InputField
        label={messages.organizationName}
        value={fields.organizationName}
        required
        onChange={(organizationName) =>
          onChange({ ...fields, organizationName })
        }
      />
      {(["websiteUrl", "logoUrl"] as const).map((key) => (
        <InputField
          key={key}
          label={messages[key]}
          value={fields[key]}
          type="url"
          onChange={(value) => onChange({ ...fields, [key]: value })}
        />
      ))}
      <div className="grid gap-1.5">
        <label className="grid gap-1.5 text-sm font-medium">
          {messages.profiles}
          <Textarea
            dir="ltr"
            aria-describedby={profilesHint}
            aria-invalid={profileUrls(fields.profiles).includes(null)}
            value={fields.profiles}
            className="min-h-20 resize-y font-mono text-sm"
            onChange={(event) =>
              onChange({ ...fields, profiles: event.currentTarget.value })
            }
          />
        </label>
        <p id={profilesHint} className="text-sm text-muted-foreground">
          {messages.profilesHint}
        </p>
      </div>
    </>
  )
}

export function ArticleFields({
  fields,
  onChange,
  messages,
}: FieldsProps<Article>) {
  return (
    <>
      <ChoiceField
        label={messages.articleKind}
        options={articleKinds}
        value={fields.articleKind}
        onChange={(articleKind) => onChange({ ...fields, articleKind })}
      />
      <InputField
        label={messages.headline}
        value={fields.headline}
        required
        onChange={(headline) => onChange({ ...fields, headline })}
      />
      {(["pageUrl", "imageUrl"] as const).map((key) => (
        <InputField
          key={key}
          label={messages[key]}
          value={fields[key]}
          type="url"
          onChange={(value) => onChange({ ...fields, [key]: value })}
        />
      ))}
      <div className="grid gap-3 sm:grid-cols-2">
        <ChoiceField
          label={messages.authorKind}
          options={authorKinds}
          optionLabel={(kind) =>
            kind === "Person" ? messages.person : messages.organization
          }
          value={fields.authorKind}
          onChange={(authorKind) => onChange({ ...fields, authorKind })}
        />
        <InputField
          label={messages.authorName}
          value={fields.authorName}
          required={Boolean(fields.authorUrl.trim())}
          onChange={(authorName) => onChange({ ...fields, authorName })}
        />
      </div>
      <InputField
        label={messages.authorUrl}
        value={fields.authorUrl}
        type="url"
        onChange={(authorUrl) => onChange({ ...fields, authorUrl })}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {(["published", "modified"] as const).map((key) => (
          <InputField
            key={key}
            label={messages[key]}
            value={fields[key]}
            type="date"
            onChange={(value) => onChange({ ...fields, [key]: value })}
          />
        ))}
      </div>
    </>
  )
}

export type CrumbRow = Crumb & { id: number }

export function BreadcrumbFields({
  fields,
  onChange,
  onAdd,
  messages,
}: FieldsProps<CrumbRow[]> & { onAdd: () => void }) {
  const list = useRef<HTMLDivElement>(null)
  const nextFocus = useRef<number | undefined>(undefined)

  useEffect(() => {
    const index = nextFocus.current
    nextFocus.current = undefined
    if (index !== undefined) {
      list.current
        ?.querySelectorAll<HTMLInputElement>("fieldset input[type=text]")
        [index]?.focus()
    }
  }, [fields])

  function update(id: number, patch: Partial<Crumb>) {
    onChange(
      fields.map((item) => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  return (
    <div ref={list} className="grid gap-4">
      {fields.map((item, index) => {
        const number = String(index + 1)
        const removeLabel = messages.removeCrumb.replace("{number}", number)
        const last = index === fields.length - 1
        return (
          <fieldset
            key={item.id}
            className="grid min-w-0 gap-3 rounded-lg border p-3"
          >
            <legend className="px-1 text-sm font-medium">
              {messages.crumb.replace("{number}", number)}
            </legend>
            <div className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <InputField
                  label={messages.crumbName}
                  value={item.name}
                  required
                  onChange={(name) => update(item.id, { name })}
                />
              </div>
              {fields.length > 2 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={removeLabel}
                  title={removeLabel}
                  onClick={(event) => {
                    if (event.detail === 0) {
                      nextFocus.current = Math.min(index, fields.length - 2)
                    }
                    onChange(fields.filter(({ id }) => id !== item.id))
                  }}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              )}
            </div>
            <InputField
              label={last ? messages.lastCrumbUrl : messages.crumbUrl}
              value={item.url}
              type="url"
              required={!last}
              onChange={(url) => update(item.id, { url })}
            />
          </fieldset>
        )
      })}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={(event) => {
          if (event.detail === 0) nextFocus.current = fields.length
          onAdd()
        }}
      >
        <Plus aria-hidden="true" data-icon="inline-start" />
        {messages.addCrumb}
      </Button>
    </div>
  )
}
