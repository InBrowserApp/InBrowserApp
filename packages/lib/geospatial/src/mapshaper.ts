import modulesUrl from "mapshaper/www/modules.js?url"
import mapshaperUrl from "mapshaper/www/mapshaper.js?url"

type MapshaperFile = string | ArrayBuffer | Uint8Array<ArrayBuffer>
type Mapshaper = {
  applyCommands: (
    commands: string,
    inputs: Record<string, MapshaperFile>
  ) => Promise<Record<string, MapshaperFile>>
}

// Supply the browser bundle's environment check inside the dedicated worker.
const browser = { document: {} } as { document: object; mapshaper: Mapshaper }
let engine: Promise<Mapshaper> | undefined

async function load() {
  Object.assign(globalThis, { window: browser })
  await import(/* @vite-ignore */ modulesUrl)
  await import(/* @vite-ignore */ mapshaperUrl)
  return browser.mapshaper
}

export async function applyMapshaper(
  commands: string,
  inputs: Record<string, MapshaperFile>
) {
  const mapshaper = await (engine ??= load())
  return mapshaper.applyCommands(commands, inputs)
}

export type { MapshaperFile }
