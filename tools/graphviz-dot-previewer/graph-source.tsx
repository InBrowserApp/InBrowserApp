import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Code } from "@workspace/ui/icons"

import { examples } from "./examples"
import type English from "./messages/en.json"

type Example = keyof typeof examples
const exampleNames = Object.keys(examples) as Example[]

export function GraphSource({
  sourceId,
  source,
  messages: m,
  onExample,
  onSource,
}: {
  sourceId: string
  source: string
  messages: typeof English
  onExample: (example: Example) => void
  onSource: (source: string) => void
}) {
  return (
    <section className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card">
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
        <label
          htmlFor={sourceId}
          className="flex items-center gap-2 font-medium"
        >
          <Code aria-hidden="true" className="size-4 text-muted-foreground" />
          {m.source}
        </label>
        <Select value="" onValueChange={(value) => onExample(value as Example)}>
          <SelectTrigger aria-label={m.example}>
            <SelectValue placeholder={m.example} />
          </SelectTrigger>
          <SelectContent position="popper">
            {exampleNames.map((key) => (
              <SelectItem key={key} value={key}>
                {m[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Textarea
        id={sourceId}
        dir="ltr"
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        wrap="off"
        value={source}
        onChange={(event) => onSource(event.target.value)}
        className="h-56 flex-auto resize-none rounded-none border-0 p-4 font-mono focus-visible:ring-inset sm:h-72 lg:h-96"
      />
    </section>
  )
}
