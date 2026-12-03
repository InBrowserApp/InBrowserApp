import type english from "./messages/en.json"

export type Messages = typeof english
export type UiMessages = Omit<
  Messages,
  "introTitle" | "intro" | "checksTitle" | "checks"
>
