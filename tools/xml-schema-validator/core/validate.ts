import {
  ParseOption,
  XmlBufferInputProvider,
  XmlDocument,
  XmlLibError,
  XsdValidator,
  xmlCleanupInputProvider,
  xmlRegisterInputProvider,
} from "libxml2-wasm"

type SchemaFile = { name: string; bytes: Uint8Array }

type ValidationRequest = {
  xml: string
  xsd: string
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

function diagnostics(error: unknown): Issue[] {
  if (!(error instanceof XmlLibError) || !error.details.length) {
    return [{ message: String(error) }]
  }
  return error.details.map(({ message, file, line, col, xpath }) => ({
    message: message.trim(),
    file: file?.replace(schemaBase, ""),
    line,
    column: col,
    path: xpath,
  }))
}

function validateXmlSchema({
  xml,
  xsd,
  dependencies,
}: ValidationRequest): ValidationResult {
  const files = Object.fromEntries(
    dependencies.map(({ name, bytes }) => [
      schemaBase + encodeURIComponent(name),
      bytes,
    ])
  )
  xmlRegisterInputProvider(new XmlBufferInputProvider(files))

  let kind: Failure = "invalidXml"
  let document: XmlDocument | undefined
  let schema: XmlDocument | undefined
  let validator: XsdValidator | undefined

  try {
    document = XmlDocument.fromString(xml, {
      ...parseOptions,
      url: "document.xml",
    })
    kind = "invalidSchema"
    schema = XmlDocument.fromString(xsd, {
      ...parseOptions,
      url: schemaBase + "schema.xsd",
    })
    validator = XsdValidator.fromDoc(schema)
    kind = "mismatch"
    validator.validate(document)
    return { kind: "valid" }
  } catch (error) {
    return { kind, issues: diagnostics(error) }
  } finally {
    validator?.dispose()
    schema?.dispose()
    document?.dispose()
    xmlCleanupInputProvider()
  }
}

export { validateXmlSchema }
export type { ValidationResult }
