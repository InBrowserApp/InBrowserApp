import { Scissors } from "@workspace/ui/icons"
import { MeshFileInput } from "@workspace/ui/components/tool/mesh-file-input/input"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import Editor from "./editor"
import { createWorker, example } from "./worker"
import type { Source } from "./geometry"
import type Messages from "./messages/en.json"

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const { result, status, run } = useMeshWorker<Source>(
    example,
    createWorker,
    (file) => ({ file })
  )
  return (
    <MeshFileInput
      accept=".stl"
      open={m.open}
      example={m.example}
      drop={m.drop}
      privacy={m.privacy}
      filled={Boolean(result)}
      icon={<Scissors aria-hidden="true" />}
      onFile={run}
      onExample={() => void run()}
      working={status === "working" ? m.loading : undefined}
      error={status === "failed" ? m.invalid : undefined}
    >
      {result && !status && (
        <Editor
          key={result.id}
          file={result.file}
          source={result.data}
          messages={m}
          lang={lang}
        />
      )}
    </MeshFileInput>
  )
}
