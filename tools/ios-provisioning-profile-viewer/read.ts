import { fromBER, OctetString } from "asn1js"
import { ContentInfo, SignedData, id_ContentType_Data } from "pkijs"
import {
  buildXmlPlist,
  encodeBase64,
  isPlistDictionary,
  parsePlistDictionary,
  type PlistValue,
} from "rork-plist"

const string = (value: PlistValue | undefined) =>
  typeof value === "string" ? value : undefined

const strings = (value: PlistValue | undefined) =>
  Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : []

export function readProfile(bytes: ArrayBuffer) {
  const { result, offset } = fromBER(bytes)
  if (offset !== bytes.byteLength) throw new Error("Invalid CMS data")
  const cms = new ContentInfo({ schema: result })
  if (cms.contentType !== ContentInfo.SIGNED_DATA) {
    throw new Error("Expected CMS SignedData")
  }
  const { eContent, eContentType } = new SignedData({ schema: cms.content })
    .encapContentInfo
  if (
    !(eContent instanceof OctetString) ||
    eContentType !== id_ContentType_Data
  ) {
    throw new Error("Missing profile payload")
  }

  const plist = parsePlistDictionary(new Uint8Array(eContent.getValue()))
  const { Entitlements, ExpirationDate, CreationDate } = plist
  if (!isPlistDictionary(Entitlements) || !(ExpirationDate instanceof Date)) {
    throw new Error("Invalid provisioning profile")
  }
  const teamIds = strings(plist.TeamIdentifier)
  const entitlementTeam = string(
    Entitlements["com.apple.developer.team-identifier"]
  )
  if (teamIds.length === 0 && entitlementTeam) teamIds.push(entitlementTeam)

  const appId =
    string(Entitlements["application-identifier"]) ??
    string(Entitlements["com.apple.application-identifier"])
  const prefix = appId?.split(".", 1)[0]
  const bundleId =
    prefix && appId?.includes(".") ? appId.slice(prefix.length + 1) : undefined
  const entitlements = Object.entries(Entitlements)
    .sort(([left], [right]) => left.localeCompare(right, "en"))
    .map(([key, value]) => ({
      key,
      value: JSON.stringify(
        value,
        (_, item: unknown) => {
          if (typeof item === "bigint") return item.toString()
          return item instanceof Uint8Array ? encodeBase64(item) : item
        },
        2
      ),
    }))

  return {
    name: string(plist.Name),
    teamName: string(plist.TeamName),
    teamIds,
    appId,
    bundleId,
    uuid: string(plist.UUID),
    created: CreationDate instanceof Date ? CreationDate : undefined,
    expires: ExpirationDate,
    platforms: strings(plist.Platform),
    allDevices: plist.ProvisionsAllDevices === true,
    devices: strings(plist.ProvisionedDevices),
    entitlements,
    entitlementPlist: buildXmlPlist(Entitlements),
  }
}

export type Profile = ReturnType<typeof readProfile>
