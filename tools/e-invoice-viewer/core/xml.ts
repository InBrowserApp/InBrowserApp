export function children(node: Element | undefined, name: string) {
  return Array.from(node?.children ?? []).filter(
    (child) => child.localName === name
  )
}

export function at(node: Element | undefined, ...path: string[]) {
  return path.reduce<Element | undefined>(
    (parent, name) => children(parent, name)[0],
    node
  )
}

export function text(node: Element | undefined, ...path: string[]) {
  return at(node, ...path)?.textContent?.trim() ?? ""
}

export function attribute(node: Element | undefined, name: string) {
  return node?.getAttribute(name)?.trim() ?? ""
}

export function texts(node: Element | undefined, name: string) {
  return children(node, name)
    .map((child) => text(child))
    .filter(Boolean)
}

export function decodeXml(bytes: Uint8Array) {
  // XML in UTF-16 can carry a BOM or begin with an encoded '<'.
  if ((bytes[0] === 0xff && bytes[1] === 0xfe) || bytes[1] === 0) {
    return new TextDecoder("utf-16le", { fatal: true }).decode(bytes)
  }
  if ((bytes[0] === 0xfe && bytes[1] === 0xff) || bytes[0] === 0) {
    return new TextDecoder("utf-16be", { fatal: true }).decode(bytes)
  }
  const declaration = new TextDecoder().decode(bytes.subarray(0, 256))
  const encoding = /^<\?xml\s[^?]*?\bencoding\s*=\s*["']([^"']+)/.exec(
    declaration
  )?.[1]
  return new TextDecoder(encoding, { fatal: true }).decode(bytes)
}
