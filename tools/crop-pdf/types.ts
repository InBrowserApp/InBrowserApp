import type messages from "./messages/en.json"

export type Messages = typeof messages

export class InvalidMargins extends Error {
  constructor(readonly pageNumber: number) {
    super("Margins leave no visible area")
  }
}
