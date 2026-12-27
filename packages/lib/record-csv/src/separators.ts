export const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}

export const delimiters = Object.values(separators).filter(Boolean)
