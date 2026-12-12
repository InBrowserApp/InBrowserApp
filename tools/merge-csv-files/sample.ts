export function sampleFiles() {
  return [
    new File(
      ["Order ID,Item,Units\n00101,Notebook,3\n00102,Pen,12"],
      "January.csv"
    ),
    new File(
      ["Item,Order ID,Region\nPencil,00103,East\nNotebook,00104,West"],
      "February.csv"
    ),
  ]
}
