export type CityNames = Readonly<Record<string, string>>
export type ZoneOption = {
  value: string
  identifier: string
  name: string
  search: string
}

// Canonical IANA names for legacy identifiers exposed by some Intl implementations.
const renamed: Record<string, string> = {
  "Africa/Asmera": "Africa/Asmara",
  "America/Buenos_Aires": "America/Argentina/Buenos_Aires",
  "America/Catamarca": "America/Argentina/Catamarca",
  "America/Coral_Harbour": "America/Atikokan",
  "America/Cordoba": "America/Argentina/Cordoba",
  "America/Godthab": "America/Nuuk",
  "America/Indianapolis": "America/Indiana/Indianapolis",
  "America/Jujuy": "America/Argentina/Jujuy",
  "America/Louisville": "America/Kentucky/Louisville",
  "America/Mendoza": "America/Argentina/Mendoza",
  "Asia/Calcutta": "Asia/Kolkata",
  "Asia/Katmandu": "Asia/Kathmandu",
  "Asia/Rangoon": "Asia/Yangon",
  "Asia/Saigon": "Asia/Ho_Chi_Minh",
  "Atlantic/Faeroe": "Atlantic/Faroe",
  "Europe/Kiev": "Europe/Kyiv",
  "Pacific/Enderbury": "Pacific/Kanton",
  "Pacific/Ponape": "Pacific/Pohnpei",
  "Pacific/Truk": "Pacific/Chuuk",
}

export function zoneIdentifier(zone: string) {
  return renamed[zone] ?? zone
}

export function zoneName(zone: string, cityNames: CityNames) {
  const canonical = zoneIdentifier(zone)
  return (
    cityNames[canonical] ??
    (canonical.split("/").at(-1) ?? canonical).replaceAll("_", " ")
  )
}

export function zoneSearchKey(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[/_-]/g, " ")
}

export function buildZoneOptions(
  zones: readonly string[],
  cityNames: CityNames
): ZoneOption[] {
  const options = new Map<string, ZoneOption>()
  for (const value of zones) {
    const identifier = zoneIdentifier(value)
    if (options.has(identifier)) continue
    const name = zoneName(value, cityNames)
    options.set(identifier, {
      value,
      identifier,
      name,
      search: zoneSearchKey(`${name} ${identifier} ${value}`),
    })
  }
  return Array.from(options.values())
}
