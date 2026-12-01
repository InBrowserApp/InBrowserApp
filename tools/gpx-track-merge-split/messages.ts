import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }
export type ToolProps = Readonly<{ messages: Messages; lang: string }>

export const selectStyle =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"
