import ICAL from "ical.js"
import { readCalendarComponents } from "./index"

type Component = InstanceType<typeof ICAL.Component>
type Zone = { component: Component; definition: string }
type Identity = {
  key: string | Component
  occurrence?: { instant: string; zone: string; series: string }
}
type Source = {
  items: (Identity & { component: Component })[]
  zones: Map<string, Zone>
}
type Selected = Identity & {
  component: Component
  source: number
  order: number
  sequence: number
  timestamp: string
}

const transitionFields = new Set([
  "dtstart",
  "tzoffsetfrom",
  "tzoffsetto",
  "rrule",
  "rdate",
  "exdate",
  "exrule",
])

function zoneDefinition(component: Component) {
  const transitions = component.getAllSubcomponents().map((transition) => {
    const rules = transition
      .getAllProperties()
      .filter((property) => transitionFields.has(property.name))
      .map((property) => property.toICALString())
      .sort()
    return JSON.stringify([transition.name, rules])
  })
  return JSON.stringify(transitions.sort())
}

export function readMergeCalendar(source: string) {
  return readCalendarComponents(source).map((calendar): Source => {
    if (calendar.getFirstPropertyValue("version") !== "2.0") {
      throw new Error("Expected iCalendar 2.0")
    }
    const method = String(
      calendar.getFirstPropertyValue("method") ?? ""
    ).toUpperCase()
    if (method && method !== "PUBLISH") {
      throw new Error("Expected a calendar export")
    }
    const zones = new Map<string, Zone>()
    const items = calendar.getAllSubcomponents().filter((component) => {
      if (component.name !== "vtimezone") return true
      const id = component.getFirstPropertyValue("tzid")
      if (typeof id !== "string" || !id) throw new Error("Missing TZID")
      const definition = zoneDefinition(component)
      const previous = zones.get(id)
      if (previous && previous.definition !== definition) {
        throw new Error("Conflicting TZID within a calendar")
      }
      zones.set(id, { component, definition })
      return false
    })
    return {
      items: items.map((component) => ({ component, ...identity(component) })),
      zones,
    }
  })
}

function identity(component: Component): Identity {
  const uid = component.getFirstPropertyValue("uid")
  if (!uid) return { key: component }
  const series = [component.name, uid]
  const recurrence = component.getFirstProperty("recurrence-id")
  if (!recurrence) return { key: JSON.stringify(series) }
  const zone = String(recurrence.getParameter("tzid") ?? "")
  const key = JSON.stringify([
    ...series,
    recurrence.type,
    zone,
    recurrence.toJSON()[3],
  ])
  const time = recurrence.getFirstValue()
  if (
    time instanceof ICAL.Time &&
    !time.isDate &&
    time.zone !== ICAL.Timezone.localTimezone
  ) {
    const instant = time.toUnixTime()
    if (Number.isFinite(instant)) {
      return {
        key,
        occurrence: {
          instant: JSON.stringify([...series, instant]),
          zone,
          series: JSON.stringify(series),
        },
      }
    }
  }
  return { key }
}

function isNewer(candidate: Selected, previous: Selected) {
  if (candidate.sequence !== previous.sequence)
    return candidate.sequence > previous.sequence
  if (candidate.timestamp !== previous.timestamp)
    return candidate.timestamp > previous.timestamp
  return candidate.order < previous.order
}

function coalesceOccurrenceTimes(selected: Map<Identity["key"], Selected>) {
  const instants = new Map<string, Selected[]>()
  for (const item of selected.values()) {
    if (!item.occurrence) continue
    const { instant } = item.occurrence
    const group = instants.get(instant)
    if (group) group.push(item)
    else instants.set(instant, [item])
  }
  for (const group of instants.values()) {
    if (group.length < 2) continue
    // Local occurrences with different wall times can share an instant at a clock change.
    if (new Set(group.map((item) => item.occurrence!.zone)).size < group.length)
      continue
    const [first, ...copies] = group as [Selected, ...Selected[]]
    const latest = copies.reduce(
      (winner, item) => (isNewer(item, winner) ? item : winner),
      first
    )
    selected.set(first.key, latest)
    for (const copy of copies) selected.delete(copy.key)
  }
}

function* referencedZones(
  component: Component,
  source: number,
  recurrenceSource = source
): Generator<{ id: string; source: number }> {
  for (const property of component.getAllProperties()) {
    const id = property.getParameter("tzid")
    if (typeof id === "string" && id) {
      yield {
        id,
        source: property.name === "recurrence-id" ? recurrenceSource : source,
      }
    }
  }
  for (const child of component.getAllSubcomponents()) {
    yield* referencedZones(child, source)
  }
}

function exportEntry(item: Selected, selected: Map<Identity["key"], Selected>) {
  const { component, occurrence, source } = item
  const entry = {
    component: new ICAL.Component(component.toJSON()),
    source,
    recurrenceSource: source,
  }
  const master = occurrence && selected.get(occurrence.series)
  const start = master?.component.getFirstProperty("dtstart")
  const startZone = String(start?.getParameter("tzid") ?? "")
  if (!master || !start || startZone === occurrence?.zone) return entry
  const time = start.getFirstValue()
  if (
    !(time instanceof ICAL.Time) ||
    time.isDate ||
    time.zone === ICAL.Timezone.localTimezone
  ) {
    return entry
  }
  const original = component.getFirstPropertyValue(
    "recurrence-id"
  ) as InstanceType<typeof ICAL.Time>
  const converted = original.convertToZone(time.zone)
  if (converted.toUnixTime() !== original.toUnixTime()) return entry
  const copy = new ICAL.Component(structuredClone(component.toJSON()))
  const occurrenceId = copy.getFirstProperty("recurrence-id")!
  occurrenceId.setValue(converted)
  if (startZone) occurrenceId.setParameter("tzid", startZone)
  else occurrenceId.removeParameter("tzid")
  return { component: copy, source, recurrenceSource: master.source }
}

export function mergeCalendars(sources: readonly Source[]) {
  const selected = new Map<Identity["key"], Selected>()
  let order = 0
  for (const [source, { items }] of sources.entries()) {
    for (const item of items) {
      const { component, key } = item
      const sequence = Number(component.getFirstPropertyValue("sequence") ?? 0)
      const timestamp = String(
        component.getFirstProperty("last-modified")?.toJSON()[3] ??
          component.getFirstProperty("dtstamp")?.toJSON()[3] ??
          ""
      )
      const candidate = { ...item, source, order: order++, sequence, timestamp }
      const previous = selected.get(key)
      if (!previous || isNewer(candidate, previous))
        selected.set(key, candidate)
    }
  }
  coalesceOccurrenceTimes(selected)
  const duplicates = order - selected.size

  const entries = Array.from(selected.values(), (item) =>
    exportEntry(item, selected)
  )
  const definitions = new Map<string, { zone?: Zone; source: number }>()
  for (const entry of entries) {
    for (const { id, source } of referencedZones(
      entry.component,
      entry.source,
      entry.recurrenceSource
    )) {
      const zone = sources[source]!.zones.get(id)
      const previous = definitions.get(id)
      if (previous && previous.zone?.definition !== zone?.definition) {
        return {
          count: selected.size,
          duplicates,
          conflict: { zone: id, sources: [previous.source, source] },
        } as const
      }
      if (!previous) definitions.set(id, { zone, source })
    }
  }
  const output = new ICAL.Component("vcalendar")
  output.addPropertyWithValue("version", "2.0")
  output.addPropertyWithValue(
    "prodid",
    "-//InBrowser.App//ICS Calendar Merger//EN"
  )
  for (const { zone } of definitions.values()) {
    if (zone)
      output.addSubcomponent(new ICAL.Component(zone.component.toJSON()))
  }
  for (const { component } of entries) {
    output.addSubcomponent(component)
  }
  return {
    count: selected.size,
    duplicates,
    output: ICAL.stringify(output.toJSON()),
  } as const
}
