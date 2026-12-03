import { createZip } from "@workspace/archive/write-zip"

// Minimal AAPT2 protobuf manifests for the fictional Trail Notes bundle.
const baseManifest =
  "CsoCGghtYW5pZmVzdCIhEgdwYWNrYWdlGhZjb20uZXhhbXBsZS50cmFpbG5vdGVzIkASC3ZlcnNpb25OYW1lCipodHRwOi8vc2NoZW1hcy5hbmRyb2lkLmNvbS9hcGsvcmVzL2FuZHJvaWQaBTEuNC4wIkASC3ZlcnNpb25Db2RlCipodHRwOi8vc2NoZW1hcy5hbmRyb2lkLmNvbS9hcGsvcmVzL2FuZHJvaWQyBToDMKBRKpYBCpMBGgh1c2VzLXNkayJBEg1taW5TZGtWZXJzaW9uCipodHRwOi8vc2NoZW1hcy5hbmRyb2lkLmNvbS9hcGsvcmVzL2FuZHJvaWQyBDoCMBgiRBIQdGFyZ2V0U2RrVmVyc2lvbgoqaHR0cDovL3NjaGVtYXMuYW5kcm9pZC5jb20vYXBrL3Jlcy9hbmRyb2lkMgQ6AjAj"
const featureManifest =
  "CkQaCG1hbmlmZXN0IiESB3BhY2thZ2UaFmNvbS5leGFtcGxlLnRyYWlsbm90ZXMiFRIFc3BsaXQaDG9mZmxpbmVfbWFwcw=="

export async function sampleBundle() {
  const entries = [
    ["BundleConfig.pb", ""],
    ["base/manifest/AndroidManifest.xml", baseManifest],
    ["offline_maps/manifest/AndroidManifest.xml", featureManifest],
    ["offline_maps/lib/arm64-v8a/libtrail.so", ""],
    ["offline_maps/lib/x86_64/libtrail.so", ""],
  ] as const
  const files = entries.map(([path, value]) => ({
    path,
    file: new File(
      [Uint8Array.from(atob(value), (character) => character.charCodeAt(0))],
      path
    ),
  }))
  const archive = await createZip(
    files,
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([archive], "trail-notes.aab")
}
