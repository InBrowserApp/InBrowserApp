import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: [
    "2fa",
    "mfa",
    "otp",
    "totp",
    "hotp",
    "authenticator",
    "verification-code",
    "google-authenticator",
    "otpauth",
    "qr",
  ],
  relatedGroups: ["authentication"],
  relatedTools: ["qr-code-reader", "random-password-generator"],
})
