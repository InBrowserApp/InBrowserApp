import { TextValidationWorkspace } from "@workspace/ui/components/tool/text-validation-workspace"

import type { Messages } from "./messages"

const example = `FROM node:22-alpine
WORKDIR /app
MAINTAINER Example
COPY package*.json ./
RNU npm ci
COPY . .
CMD ["node", "index.js"]
`

export default function DockerfileChecker({
  messages,
}: {
  messages: Messages
}) {
  return (
    <TextValidationWorkspace
      example={example}
      editorClassName="h-56 sm:h-72"
      messages={messages}
      severityLabels={messages}
      check={async (source) => {
        const { checkDockerfile } = await import("./core/check")
        return checkDockerfile(source).map((finding) => ({
          path: finding.code,
          message: messages[finding.summary],
          detail: finding.detail,
          warning: finding.warning,
          location: finding.location,
        }))
      }}
    />
  )
}
