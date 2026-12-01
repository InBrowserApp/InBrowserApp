import { Button } from "@workspace/ui/components/ui/button"
import { Copy, LayoutGrid, Plus, Trash2 } from "@workspace/ui/icons"
import type { Page } from "./document"
import type { Messages } from "./toolbar"

export function PagesBar({
  messages,
  pages,
  active,
  go,
  add,
  duplicate,
  remove,
  rename,
}: {
  messages: Messages
  pages: Page[]
  active: number
  go: (index: number) => void
  add: () => void
  duplicate: () => void
  remove: () => void
  rename: (name: string) => void
}) {
  const page = pages[active]!
  const label = (index: number) =>
    messages.pageNumber.replace("{number}", String(index + 1))
  return (
    <div className="flex flex-wrap items-center gap-1.5 border-b px-2 py-1.5">
      <LayoutGrid
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
      <select
        aria-label={messages.pages}
        value={active}
        onChange={(event) => go(Number(event.target.value))}
        className="max-w-36 rounded border bg-background px-2 py-1 text-sm"
      >
        {pages.map((item, index) => (
          <option key={index} value={index}>
            {item.name || label(index)}
          </option>
        ))}
      </select>
      <input
        key={`${active}:${page.name}`}
        aria-label={messages.pageName}
        defaultValue={page.name}
        placeholder={label(active)}
        className="w-28 rounded border bg-background px-2 py-1 text-sm sm:w-40"
        onBlur={(event) => rename(event.target.value.trim())}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur()
        }}
      />
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={messages.addPage}
        title={messages.addPage}
        onClick={add}
      >
        <Plus />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={messages.duplicatePage}
        title={messages.duplicatePage}
        onClick={duplicate}
      >
        <Copy />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={messages.deletePage}
        title={messages.deletePage}
        disabled={pages.length === 1}
        onClick={remove}
      >
        <Trash2 />
      </Button>
    </div>
  )
}
