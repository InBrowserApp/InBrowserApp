declare module "@sabaki/sgf" {
  type Data = Record<string, string[]>
  type Node = {
    id: number
    data: Data
    parentId: number | null
    children: Node[]
  }
  type Token = {
    type:
      | "parenthesis"
      | "semicolon"
      | "prop_ident"
      | "c_value_type"
      | "invalid"
    value: string
  }
  const sgf: {
    tokenize(contents: string): Token[]
    tokenizeBuffer(contents: import("buffer").Buffer): Token[]
    parseTokens(tokens: Iterable<Token>): Node[]
    stringify(nodes: Node[]): string
  }
  export default sgf
}
