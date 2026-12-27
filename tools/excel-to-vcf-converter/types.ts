import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }
