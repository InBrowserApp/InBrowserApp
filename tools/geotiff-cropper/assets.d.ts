declare module "*?gzip-url" {
  const url: string
  export default url
}

declare module "gdal3.js/dist/package/gdal3.dev.js" {
  import initGdal from "gdal3.js"

  type Gdal = Awaited<ReturnType<typeof initGdal>>
  // The upstream worker filesystem accepts File arrays as well as FileList.
  export default function createGdal(
    options?: Parameters<typeof initGdal>[0]
  ): Promise<Gdal & { open(files: File[]): ReturnType<Gdal["open"]> }>
}
