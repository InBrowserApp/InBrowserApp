import type { ReactNode } from "react"

import {
  ViewportFocusButton,
  ViewportFrame,
} from "@workspace/ui/components/tool/viewport-focus"
import { useWorkspaceFocus } from "@workspace/ui/lib/use-workspace-focus"
import { WorkspacePortal } from "@workspace/ui/lib/workspace-portal"

export function ExpandableWorkspace({
  label,
  messages,
  children,
  active = true,
}: {
  label: string
  messages: { focus: string; exitFocus: string }
  children: ReactNode
  active?: boolean
}) {
  const focus = useWorkspaceFocus()
  return (
    <ViewportFrame label={label} focus={focus} className="border-0">
      <WorkspacePortal.Provider
        value={focus.focused ? (focus.frame.current ?? undefined) : undefined}
      >
        {(active || focus.focused) && (
          <div className="flex shrink-0 justify-end px-2 py-1">
            <ViewportFocusButton focus={focus} messages={messages} />
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col group-data-[focus]/viewport:overflow-auto group-data-[focus]/viewport:px-2">
          {children}
        </div>
      </WorkspacePortal.Provider>
    </ViewportFrame>
  )
}
