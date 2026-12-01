import {
  ProjectionBatch,
  type ProjectionBatchMessages,
} from "@workspace/ui/components/tool/projection-batch"
import {
  systems,
  systemLabel,
  webMercator,
} from "@workspace/geospatial/coordinate-systems"
import { exampleBatch } from "./example"

export type Messages = ProjectionBatchMessages

const presets = systems.map(systemLabel)

export default function Client({
  messages,
  lang,
}: Readonly<{ messages: Messages; lang: string }>) {
  return (
    <ProjectionBatch
      messages={messages}
      lang={lang}
      formats=".zip, .shp, .shx, .dbf, .prj, .cpg"
      accept=".zip,.shz,.shp,.shx,.dbf,.prj,.cpg,application/zip"
      mime="application/zip"
      archiveName="reprojected-shapefiles.zip"
      defaultTarget={systemLabel(webMercator)}
      presets={presets}
      example={exampleBatch}
      createWorker={() =>
        new Worker(new URL("./convert.worker.ts", import.meta.url), {
          type: "module",
        })
      }
    />
  )
}
