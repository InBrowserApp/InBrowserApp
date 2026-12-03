import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Workflow } from "@workspace/ui/icons"

export function DiagramTools({
  title,
  disabled,
  actions,
}: {
  title: string
  disabled: boolean
  actions: readonly (readonly [string, typeof Workflow, () => void, boolean])[]
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b px-3 py-1.5">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <Workflow aria-hidden="true" className="size-4 text-muted-foreground" />
        {title}
      </h2>
      <div className="flex items-center gap-1">
        {actions.map(([label, Icon, onClick, unavailable]) => (
          <DocumentIconButton
            key={label}
            label={label}
            disabled={disabled || unavailable}
            onClick={onClick}
          >
            <Icon />
          </DocumentIconButton>
        ))}
      </div>
    </div>
  )
}
