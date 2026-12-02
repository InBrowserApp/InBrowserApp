export class MissingMdfFile extends Error {}
export class MultipleMdfImages extends Error {}

function isMdf(file: File) {
  return /\.mdf$/i.test(file.name)
}

export function selectMdfFiles(files: File[]) {
  const images = files.filter(isMdf)
  if (images.length > 1 || files.length - images.length > 1) {
    throw new MultipleMdfImages()
  }
  const [image] = images
  if (!image) throw new MissingMdfFile()
  return { image, descriptor: files.find((file) => file !== image) }
}

export function resumeMdfSelection(current: File[], incoming: File[]) {
  const [file, ...remaining] = incoming
  if (!file || remaining.length) return incoming
  const companion = current.find((selected) => isMdf(selected) !== isMdf(file))
  return companion ? [companion, file] : incoming
}
