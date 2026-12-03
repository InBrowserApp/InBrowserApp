import {
  add,
  displayTime,
  exact,
  matchingRate,
  parseTime,
  seconds,
  zero,
} from "./rational-time"
import type { Time } from "./rational-time"
import type { FrameRate } from "@workspace/timecode"
import type { ClipList } from "../types"

type Context = {
  sequence: string
  rate: FrameRate | undefined
  shift: Time
}
type Resources = Map<string, Element>

const unsupported = new Set([
  "audition",
  "clip",
  "mc-clip",
  "ref-clip",
  "sync-clip",
  "transition",
  "audio",
  "video",
  "spine",
])

function child(parent: Element, name: string) {
  return Array.from(parent.children).find(
    (element) => element.localName === name
  )
}

function mediaName(asset: Element, fallback: string) {
  const name = asset.getAttribute("name")
  if (name) return name
  const original = Array.from(asset.children).find(
    (item) =>
      item.localName === "media-rep" &&
      item.getAttribute("kind") === "original-media"
  )
  const uri = original?.getAttribute("src") || asset.getAttribute("src")
  const filename = uri?.split("/").at(-1)
  if (!filename) return fallback
  try {
    return decodeURIComponent(filename)
  } catch {
    return filename
  }
}

function rate(resources: Resources, format: string, drop: boolean) {
  const duration = resources.get(format)?.getAttribute("frameDuration")
  return matchingRate(duration ? parseTime(duration) : undefined, drop)
}

function readAssetClip(
  node: Element,
  context: Context,
  resources: Resources,
  result: ClipList
) {
  const reference = node.getAttribute("ref") ?? ""
  const asset = resources.get(reference)
  const label = node.getAttribute("name") || reference || node.localName
  if (asset?.localName !== "asset") {
    result.skipped.push({ label, issue: "missingAsset" })
    return
  }
  const conform = child(node, "conform-rate")
  if (
    child(node, "timeMap") ||
    (conform && conform.getAttribute("scaleEnabled") !== "0") ||
    node.hasAttribute("audioStart") ||
    node.hasAttribute("audioDuration")
  ) {
    result.skipped.push({ label, issue: "unsupported" })
    return
  }
  const start = parseTime(node.getAttribute("start") ?? "0s")
  const offset = parseTime(node.getAttribute("offset") ?? "0s")
  const duration = parseTime(
    node.getAttribute("duration") ?? asset.getAttribute("duration") ?? ""
  )
  if (!start || !offset || !duration || duration.numerator <= 0n) {
    result.skipped.push({ label, issue: "invalidTiming" })
    return
  }

  const sourceOut = add(start, duration)
  const timelineIn = add(context.shift, offset)
  const timelineOut = add(timelineIn, duration)
  const sourceRate = rate(
    resources,
    asset.getAttribute("format") ?? "",
    node.getAttribute("tcFormat") === "DF"
  )
  result.rows.push({
    sequence: context.sequence,
    clip: mediaName(asset, label),
    lane: node.getAttribute("lane") ?? "0",
    sourceIn: displayTime(start, sourceRate),
    sourceOut: displayTime(sourceOut, sourceRate),
    timelineIn: displayTime(timelineIn, context.rate),
    timelineOut: displayTime(timelineOut, context.rate),
    duration: seconds(duration),
    exact: [
      exact(start),
      exact(sourceOut),
      exact(timelineIn),
      exact(timelineOut),
      exact(duration),
    ],
  })
  scan(
    node,
    { ...context, shift: add(timelineIn, start, -1n) },
    resources,
    result
  )
}

function scan(
  parent: Element,
  context: Context,
  resources: Resources,
  result: ClipList
) {
  for (const node of parent.children) {
    if (node.getAttribute("enabled") === "0") continue
    const label = node.getAttribute("name") || node.localName
    if (node.localName === "asset-clip") {
      readAssetClip(node, context, resources, result)
    } else if (node.localName === "gap" || node.localName === "title") {
      const offset = parseTime(node.getAttribute("offset") ?? "0s")
      const start = parseTime(node.getAttribute("start") ?? "0s")
      if (!offset || !start) {
        result.skipped.push({ label, issue: "invalidTiming" })
        continue
      }
      scan(
        node,
        { ...context, shift: add(add(context.shift, offset), start, -1n) },
        resources,
        result
      )
    } else if (
      unsupported.has(node.localName) ||
      node.querySelector("asset-clip")
    ) {
      result.skipped.push({ label, issue: "unsupported" })
    }
  }
}

export function parseFcpXml(source: string): ClipList {
  // Final Cut uses the plain <!DOCTYPE fcpxml> declaration. Entity definitions
  // and external DTDs are not needed to read its interchange files.
  if (/<!ENTITY\b|<!DOCTYPE\s+(?!fcpxml\s*>)/i.test(source))
    throw new Error("invalidFile")
  const document = new DOMParser().parseFromString(source, "application/xml")
  const root = document.documentElement
  if (root?.localName !== "fcpxml" || document.querySelector("parsererror"))
    throw new Error("invalidFile")

  const resources: Resources = new Map()
  const resourceList = child(root, "resources")
  if (resourceList) {
    for (const resource of resourceList.children) {
      const id = resource.getAttribute("id")
      if (id) resources.set(id, resource)
    }
  }

  const result: ClipList = { format: "fcpxml", rows: [], skipped: [] }
  for (const project of root.querySelectorAll("project")) {
    const sequence = child(project, "sequence")
    const spine = sequence && child(sequence, "spine")
    if (!sequence || !spine) continue
    scan(
      spine,
      {
        sequence: project.getAttribute("name") ?? "",
        rate: rate(
          resources,
          sequence.getAttribute("format") ?? "",
          sequence.getAttribute("tcFormat") === "DF"
        ),
        shift: zero,
      },
      resources,
      result
    )
  }
  return result
}
