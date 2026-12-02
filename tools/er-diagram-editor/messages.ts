import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

export type EditorMessages = Omit<
  Messages,
  | "aboutHeading"
  | "aboutBody"
  | "stepsHeading"
  | "step1"
  | "step2"
  | "step3"
  | "privacyHeading"
  | "privacyBody"
>
