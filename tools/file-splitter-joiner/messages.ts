export type SplitJoinMessages = typeof import("./messages/en.json")
export type PanelProps = Readonly<{ lang: string; messages: SplitJoinMessages }>
