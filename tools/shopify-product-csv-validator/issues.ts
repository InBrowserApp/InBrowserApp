type IssueCode =
  | "delimiter"
  | "quote"
  | "rowWidth"
  | "emptyData"
  | "blankHeader"
  | "unknownHeader"
  | "renameHeader"
  | "duplicateHeader"
  | "missingHeader"
  | "missingValue"
  | "invalidValue"
  | "handleFormat"
  | "missingHandle"
  | "noncontiguous"
  | "repeatedTitle"
  | "optionPair"
  | "optionName"
  | "duplicateVariant"
  | "variantDependency"

export type Issue = {
  row: number
  code: IssueCode
  params?: Record<string, string | number>
  warning?: true
}
