export const sample = `"The Bookshop API catalog."
schema {
  query: Query
  mutation: Mutation
}

"Label a field that is replaced on a given date."
directive @sunset(date: String!) on FIELD_DEFINITION

type Query {
  "Find a book by its catalog ID."
  book(id: ID!): Book
  "Search the catalog."
  books(limit: Int = 20, category: Category): [Book!]!
}

type Mutation {
  "Add a title to the catalog."
  addBook(input: NewBook!): Book!
}

interface CatalogItem {
  id: ID!
  title: String!
}

type Book implements CatalogItem {
  id: ID!
  title: String!
  author: String!
  category: Category!
  "The legacy catalog identifier."
  slug: String @deprecated(reason: "Use id instead.")
}

enum Category {
  FICTION
  NONFICTION
  POETRY
}

input NewBook {
  title: String!
  author: String!
  category: Category = FICTION
}
`
