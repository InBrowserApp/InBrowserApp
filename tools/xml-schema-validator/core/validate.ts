import {
  ParseOption,
  XmlBufferInputProvider,
  XmlDocument,
  type XmlElement,
  XmlLibError,
  XsdValidator,
  xmlCleanupInputProvider,
  xmlRegisterInputProvider,
} from "libxml2-wasm"

type SchemaFile = { name: string; bytes: Uint8Array }

type ValidationRequest = {
  xml: string
  xsd: string
  xmlName?: string
  xsdName?: string
  dependencies: SchemaFile[]
}

type Issue = {
  message: string
  file?: string
  line?: number
  column?: number
  path?: string
}

type Failure = "invalidXml" | "invalidSchema" | "mismatch"

type ValidationResult = { kind: "valid" } | { kind: Failure; issues: Issue[] }

const schemaBase = "file:///schema/"
const parseOptions = {
  encoding: "utf-8",
  option: ParseOption.XML_PARSE_NO_XXE | ParseOption.XML_PARSE_BIG_LINES,
}

function diagnostics(
  error: unknown,
  describeFile: (file: string) => string
): Issue[] {
  if (!(error instanceof XmlLibError) || !error.details.length) {
    return [{ message: String(error) }]
  }
  return error.details.map(({ message, file, line, col, xpath }) => ({
    message: message.trim(),
    file: file && describeFile(file),
    line,
    column: col,
    path: xpath,
  }))
}

function findImportMismatch(
  documents: Map<string, XmlDocument>,
  describeFile: (url: string) => string
): Issue | undefined {
  const namespaces = { xs: "http://www.w3.org/2001/XMLSchema" }
  for (const [url, document] of documents) {
    const imports = document.find(
      "/xs:schema/xs:import[@schemaLocation]",
      namespaces
    ) as XmlElement[]
    for (const entry of imports) {
      const targetUrl = new URL(entry.attr("schemaLocation")!.value, url).href
      const target = documents.get(targetUrl)
      if (
        target &&
        entry.attr("namespace")?.value !==
          target.root.attr("targetNamespace")?.value
      ) {
        return {
          message:
            "The target namespace in " +
            describeFile(targetUrl) +
            " does not match the import.",
          file: describeFile(url),
          line: entry.line,
        }
      }
    }
  }
  return undefined
}

function validateXmlSchema({
  xml,
  xsd,
  xmlName = "document.xml",
  xsdName = "schema.xsd",
  dependencies,
}: ValidationRequest): ValidationResult {
  const files = new Map(
    dependencies.map((file) => [
      schemaBase + encodeURIComponent(file.name),
      file,
    ])
  )
  const provider = new XmlBufferInputProvider(
    Object.fromEntries([...files].map(([url, file]) => [url, file.bytes]))
  )
  const unresolved = new Set<string>()
  const loaded = new Set<string>()
  const match = provider.match.bind(provider)
  provider.match = (url) => {
    const found = match(url)
    if (found) loaded.add(url)
    else unresolved.add(url)
    return found
  }
  xmlRegisterInputProvider(provider)

  function describeFile(url: string) {
    if (url === schemaBase) return xsdName
    return files.get(url)?.name ?? url.replace(schemaBase, "")
  }

  let kind: Failure = "invalidXml"
  let document: XmlDocument | undefined
  let schema: XmlDocument | undefined
  let validator: XsdValidator | undefined
  const dependencyDocuments = new Map<string, XmlDocument>()

  try {
    document = XmlDocument.fromString(xml, {
      ...parseOptions,
      url: xmlName,
    })
    kind = "invalidSchema"
    schema = XmlDocument.fromString(xsd, {
      ...parseOptions,
      url: schemaBase,
    })
    validator = XsdValidator.fromDoc(schema)
    // libxml2 can compile a schema after skipping an unavailable import.
    if (unresolved.size) {
      return {
        kind: "invalidSchema",
        issues: [...unresolved].map((url) => ({
          message: "Could not load referenced schema " + describeFile(url),
        })),
      }
    }
    for (const url of loaded) {
      dependencyDocuments.set(
        url,
        XmlDocument.fromBuffer(files.get(url)!.bytes, {
          url,
          option: parseOptions.option,
        })
      )
    }
    const namespaceIssue = findImportMismatch(
      new Map([[schemaBase, schema], ...dependencyDocuments]),
      describeFile
    )
    if (namespaceIssue)
      return { kind: "invalidSchema", issues: [namespaceIssue] }
    kind = "mismatch"
    validator.validate(document)
    return { kind: "valid" }
  } catch (error) {
    return { kind, issues: diagnostics(error, describeFile) }
  } finally {
    validator?.dispose()
    for (const imported of dependencyDocuments.values()) imported.dispose()
    schema?.dispose()
    document?.dispose()
    xmlCleanupInputProvider()
  }
}

export { validateXmlSchema }
export type { ValidationRequest, ValidationResult }
