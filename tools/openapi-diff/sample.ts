const baseline = `openapi: 3.1.0
info:
  title: Bookshop API
  version: 1.0.0
paths:
  /books:
    get:
      summary: List books
      responses:
        '200':
          description: Books in the catalog
  /featured:
    get:
      summary: List featured books
      responses:
        '200':
          description: Featured selections
components:
  schemas:
    Book:
      type: object
      required: [title]
      properties:
        title: { type: string }
`

const candidate = `openapi: 3.1.0
info:
  title: Bookshop API
  version: 1.1.0
paths:
  /books:
    get:
      summary: List books
      responses:
        '200':
          description: Books in the catalog
    post:
      summary: Add a book
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/Book' }
      responses:
        '201':
          description: Book added
components:
  schemas:
    Book:
      type: object
      required: [title]
      properties:
        title: { type: string }
        author: { type: string }
`

export const sample = { baseline, candidate }
