import { DockerfileParser, Keyword } from "dockerfile-ast"
import { ValidationCode, validate } from "dockerfile-utils"

import type { Instruction } from "dockerfile-ast"
import type { Messages } from "../messages"

const summaries: Partial<Record<ValidationCode, keyof Messages>> = {
  [ValidationCode.ARGUMENT_MISSING]: "checkArguments",
  [ValidationCode.ARGUMENT_EXTRA]: "checkArguments",
  [ValidationCode.ARGUMENT_REQUIRES_ONE]: "checkArguments",
  [ValidationCode.ARGUMENT_REQUIRES_AT_LEAST_ONE]: "checkArguments",
  [ValidationCode.ARGUMENT_REQUIRES_TWO]: "checkArguments",
  [ValidationCode.ARGUMENT_REQUIRES_AT_LEAST_TWO]: "checkArguments",
  [ValidationCode.ARGUMENT_REQUIRES_ONE_OR_THREE]: "checkArguments",
  [ValidationCode.ARGUMENT_UNNECESSARY]: "checkArguments",
  [ValidationCode.HEALTHCHECK_CMD_ARGUMENT_MISSING]: "checkArguments",
  [ValidationCode.DUPLICATE_BUILD_STAGE_NAME]: "duplicateStage",
  [ValidationCode.INVALID_BUILD_STAGE_NAME]: "checkStageName",
  [ValidationCode.INVALID_AS]: "checkStageName",
  [ValidationCode.FLAG_AT_LEAST_ONE]: "checkOption",
  [ValidationCode.FLAG_DUPLICATE]: "checkOption",
  [ValidationCode.FLAG_INVALID_DURATION]: "checkOption",
  [ValidationCode.FLAG_LESS_THAN_1MS]: "checkOption",
  [ValidationCode.FLAG_MISSING_DURATION]: "checkOption",
  [ValidationCode.FLAG_MISSING_VALUE]: "checkOption",
  [ValidationCode.FLAG_UNKNOWN_UNIT]: "checkOption",
  [ValidationCode.FLAG_INVALID_FROM_VALUE]: "checkOption",
  [ValidationCode.FLAG_EXPECTED_BOOLEAN_VALUE]: "checkOption",
  [ValidationCode.UNKNOWN_ADD_FLAG]: "unknownOption",
  [ValidationCode.UNKNOWN_COPY_FLAG]: "unknownOption",
  [ValidationCode.UNKNOWN_FROM_FLAG]: "unknownOption",
  [ValidationCode.UNKNOWN_HEALTHCHECK_FLAG]: "unknownOption",
  [ValidationCode.NO_SOURCE_IMAGE]: "missingBase",
  [ValidationCode.INVALID_REFERENCE_FORMAT]: "missingBase",
  [ValidationCode.BASE_NAME_EMPTY]: "missingBase",
  [ValidationCode.INVALID_ESCAPE_DIRECTIVE]: "checkDirective",
  [ValidationCode.DUPLICATED_ESCAPE_DIRECTIVE]: "checkDirective",
  [ValidationCode.SHELL_JSON_FORM]: "checkJson",
  [ValidationCode.SHELL_REQUIRES_ONE]: "checkJson",
  [ValidationCode.JSON_IN_SINGLE_QUOTES]: "checkJson",
  [ValidationCode.EMPTY_CONTINUATION_LINE]: "noBlankContinuation",
  [ValidationCode.MULTIPLE_INSTRUCTIONS]: "duplicateInstruction",
  [ValidationCode.UNKNOWN_INSTRUCTION]: "unknownInstruction",
  [ValidationCode.DEPRECATED_MAINTAINER]: "useLabel",
}

const execKeywords = new Set<string>([
  Keyword.RUN,
  Keyword.CMD,
  Keyword.ENTRYPOINT,
])
// Either casing is valid, and a relative WORKDIR can depend on earlier
// instructions and the base image.
const suppressed = new Set([
  ValidationCode.CASING_INSTRUCTION,
  ValidationCode.CASING_DIRECTIVE,
  ValidationCode.WORKDIR_IS_NOT_ABSOLUTE,
])

function hasNonStringExecArguments(args: string | null): boolean {
  if (!args?.startsWith("[")) return false
  let values: unknown[]
  try {
    values = JSON.parse(args)
  } catch {
    // Docker permits shell commands such as RUN [ -f /path ].
    return false
  }
  return values.some((value) => typeof value !== "string")
}

export function checkDockerfile(source: string) {
  const lineOffsets = [0]
  for (const newline of source.matchAll(/\r\n|\n|\r/g)) {
    lineOffsets.push(newline.index + newline[0].length)
  }

  function locationOf({
    start,
    end,
  }: ReturnType<Instruction["getInstructionRange"]>) {
    return {
      offset: lineOffsets[start.line]! + start.character,
      endOffset: Math.min(
        (lineOffsets[end.line] ?? source.length) + end.character,
        source.length
      ),
      line: start.line + 1,
      column: start.character + 1,
    }
  }

  const findings = validate(source).flatMap((diagnostic) => {
    const code = diagnostic.code as ValidationCode
    if (suppressed.has(code)) return []
    const location = locationOf(diagnostic.range)
    // ADD --unpack is valid in Dockerfile syntax 1.17 and newer.
    if (
      code === ValidationCode.UNKNOWN_ADD_FLAG &&
      source.slice(location.offset, location.endOffset) === "--unpack"
    )
      return []

    const summary = summaries[code] ?? "checkSyntax"
    return [
      {
        summary,
        code: ValidationCode[code],
        detail: diagnostic.message as string,
        warning:
          diagnostic.severity === 2 ||
          summary === "unknownOption" ||
          code === ValidationCode.DUPLICATE_BUILD_STAGE_NAME,
        location,
      },
    ]
  })
  for (const instruction of DockerfileParser.parse(source).getInstructions()) {
    if (
      !execKeywords.has(instruction.getKeyword()) ||
      !hasNonStringExecArguments(instruction.getArgumentsContent())
    )
      continue
    findings.push({
      code: "JSON_ARGUMENT_NOT_STRING",
      summary: "checkJson",
      detail: `${instruction.getKeyword()} exec-form arguments must be strings.`,
      warning: false,
      location: locationOf(instruction.getArgumentsRange()!),
    })
  }
  return findings.sort((a, b) => a.location.offset - b.location.offset)
}
