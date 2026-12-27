export const defaults = { collapse: true, trim: true, nbsp: true, tabs: false }
export const inputLimit = 100000

export function cleanSpaces(text: string, options: typeof defaults) {
  let value = text
  if (options.nbsp) value = value.replace(/[\u00a0\u202f]/g, " ")
  if (options.tabs) value = value.replaceAll("\t", " ")
  // Trim runs next to cell and line boundaries without consuming those separators.
  const boundary = /[\t\r\n\u2028\u2029]/
  return value.replace(/ +/g, (spaces: string, start: number) => {
    const end = start + spaces.length
    if (
      options.trim &&
      (start === 0 ||
        end === value.length ||
        boundary.test(value[start - 1]!) ||
        boundary.test(value[end]!))
    )
      return ""
    return options.collapse ? " " : spaces
  })
}
