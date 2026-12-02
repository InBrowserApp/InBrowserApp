export class MultipleCueImages extends Error {}

export function isCueFile(file: File) {
  return /\.cue$/i.test(file.name)
}

export function selectCueFiles(files: File[]) {
  const descriptors = files.filter(isCueFile)
  if (descriptors.length > 1 || (!descriptors.length && files.length > 1)) {
    throw new MultipleCueImages()
  }
  const [cue] = descriptors
  return { bins: files.filter((file) => file !== cue), cue }
}

export function resumeCueSelection(current: File[], incoming: File[]) {
  if (!current.some(isCueFile)) {
    return incoming.length === 1 && incoming.some(isCueFile)
      ? [...current, ...incoming]
      : incoming
  }
  if (incoming.some(isCueFile)) return incoming
  const key = (file: File) => file.name.normalize("NFC").toLowerCase()
  const replaced = new Set(incoming.map(key))
  return [...current.filter((file) => !replaced.has(key(file))), ...incoming]
}

export function listCueFilenames(filenames: string[], lang: string) {
  return new Intl.ListFormat(lang, { style: "short" }).format(
    filenames.map((name) => `\u2068${name}\u2069`)
  )
}
