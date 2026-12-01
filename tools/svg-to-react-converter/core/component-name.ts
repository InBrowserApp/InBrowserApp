function isComponentName(value: string) {
  return /^[\p{Lu}\p{Lt}][$\p{ID_Continue}]*$/u.test(value)
}

function nameFromFilename(filename: string) {
  const words =
    filename
      .normalize("NFC")
      .replace(/\.svg$/i, "")
      .replaceAll("_", " ")
      .match(/\p{ID_Continue}+/gu) ?? []
  const name = words
    .map((word) => word.replace(/^./u, (first) => first.toUpperCase()))
    .join("")
  if (!name) return "SvgIcon"
  return isComponentName(name) ? name : `Svg${name}`
}

export { isComponentName, nameFromFilename }
