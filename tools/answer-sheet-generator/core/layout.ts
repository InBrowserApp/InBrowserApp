export const choices = ["AB", "ABC", "ABCD", "ABCDE", "1234", "12345"]

export function layout(text: string, duplicate: boolean) {
  const count = Number(text)
  if (!Number.isInteger(count) || count < 1 || count > 100) return null
  const canDuplicate = count <= 25
  const two = duplicate && canDuplicate
  const columns = Math.ceil(count / (two ? 10 : 25))
  const rows = Math.ceil(count / columns)
  return { count, canDuplicate, two, columns, rows }
}
