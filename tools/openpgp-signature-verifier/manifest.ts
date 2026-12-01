import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "network",
  icon: "file-check",
  tags: [
    "OpenPGP",
    "PGP",
    "GPG",
    "GnuPG",
    "file",
    "signature",
    "verify",
    "detached",
    "fingerprint",
  ],
  relatedGroups: ["public-key-inspection"],
  relatedTools: [
    "pgp-key-generator",
    "file-checksum-verifier",
    "ssh-public-key-fingerprint",
  ],
})
