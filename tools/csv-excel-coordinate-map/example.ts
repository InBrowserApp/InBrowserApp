import { buildTable } from "./core/table"

export const example = buildTable("world-cities.csv", [
  ["Name", "Latitude", "Longitude", "Country"],
  ["Lisbon", "38.7223", "-9.1393", "Portugal"],
  ["Nairobi", "-1.2921", "36.8219", "Kenya"],
  ["Santiago", "-33.4489", "-70.6693", "Chile"],
  ["Vancouver", "49.2827", "-123.1207", "Canada"],
  ["Tokyo", "35.6762", "139.6503", "Japan"],
  ["Auckland", "-36.8509", "174.7645", "New Zealand"],
])
