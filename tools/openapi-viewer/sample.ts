export const sample = `openapi: 3.1.0
info:
  title: Bookshop API
  version: 1.0.0
  description: Browse the catalog and add books to the shop.
servers:
  - url: https://api.example.com/v1
paths:
  /books:
    get:
      summary: List books
      tags: [Books]
      parameters:
        - name: limit
          in: query
          description: Maximum number of books to return.
          schema: { type: integer, default: 20 }
      responses:
        '200':
          description: Books in the catalog
          content:
            application/json:
              schema:
                type: array
                items: { $ref: '#/components/schemas/Book' }
    post:
      summary: Add a book
      tags: [Books]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/NewBook' }
            example: { title: The Left Hand of Darkness, author: Ursula K. Le Guin }
      responses:
        '201':
          description: Book added to the catalog
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Book' }
  /books/{id}:
    parameters:
      - name: id
        in: path
        required: true
        description: The book's catalog ID.
        schema: { type: string }
    get:
      summary: Get a book
      tags: [Books]
      responses:
        '200':
          description: Book found
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Book' }
              example: { id: bk_001, title: Kindred, author: Octavia E. Butler }
        '404':
          description: No book has that ID
components:
  schemas:
    Book:
      type: object
      required: [id, title, author]
      properties:
        id: { type: string }
        title: { type: string }
        author: { type: string }
    NewBook:
      type: object
      required: [title, author]
      properties:
        title: { type: string }
        author: { type: string }
`
