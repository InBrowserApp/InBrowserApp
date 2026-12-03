import type English from "./messages/en.json"

export type Messages = Omit<
  typeof English,
  | "aboutTitle"
  | "about"
  | "matchingTitle"
  | "matching"
  | "versionsTitle"
  | "versions"
>
