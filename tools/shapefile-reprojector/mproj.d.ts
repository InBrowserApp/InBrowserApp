declare module "mproj" {
  const mproj: {
    internal: {
      wkt_from_proj4: (definition: string) => string
      wkt2_to_proj4: (definition: string) => string
    }
  }
  export default mproj
}
