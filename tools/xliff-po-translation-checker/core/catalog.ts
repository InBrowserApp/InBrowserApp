export type Translation = {
  location: string | number
  plural?: number
  source: string
  target: string
  sourceText?: string
  targetText?: string
  sourceCodes?: string[]
  targetCodes?: string[]
  fuzzy?: boolean
  untranslated?: boolean
}

export type Catalog = {
  checked: number
  findings: Finding[]
}

export const issueTypes = [
  "untranslated",
  "fuzzy",
  "missingPlaceholder",
  "extraPlaceholder",
  "missingTag",
  "extraTag",
] as const

export type IssueType = (typeof issueTypes)[number]
export type Finding = { entry: Translation; type: IssueType; details: string[] }
