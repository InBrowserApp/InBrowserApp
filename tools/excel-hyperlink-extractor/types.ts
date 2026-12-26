import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

export type Link = {
  sheet: string
  address: string
  target: string
  label: string
}
export type Reply = Link[] | "failed" | "limit"
