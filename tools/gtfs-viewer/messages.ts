import type Catalog from "./messages/en.json"

export type Messages = Omit<typeof Catalog, "article">
