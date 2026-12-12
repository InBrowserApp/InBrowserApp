export type ChecksumMessages = typeof import("./messages/en.json")
export type Props = Readonly<{ lang: string; messages: ChecksumMessages }>
