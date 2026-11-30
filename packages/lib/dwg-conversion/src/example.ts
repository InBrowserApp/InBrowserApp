import exampleUrl from "./bracket.dwg?url"

export async function exampleDwg() {
  const response = await fetch(exampleUrl)
  if (!response.ok) throw new Error("Could not load the sample drawing")
  return new File([await response.blob()], "bracket.dwg")
}
