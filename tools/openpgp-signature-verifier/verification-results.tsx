import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { BadgeCheck, TriangleAlert } from "@workspace/ui/icons"

import type { SignatureCheck } from "./core/verify"
import type { VerifierMessages } from "./messages"

export function verificationSummary(checks: SignatureCheck[]) {
  const passed = checks.filter((check) => check.status === "valid").length
  if (passed === 0) return "failed"
  return passed === checks.length ? "passed" : "partial"
}

export function VerificationResults({
  checks,
  messages,
}: Readonly<{ checks: SignatureCheck[]; messages: VerifierMessages }>) {
  const summary = verificationSummary(checks)
  const passed = summary === "passed"
  const StatusIcon = passed ? BadgeCheck : TriangleAlert

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <StatusIcon
            className={
              passed
                ? "size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                : "size-5 shrink-0 text-destructive"
            }
            aria-hidden="true"
          />
          {messages[summary]}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-4">
        <ul className="min-w-0 divide-y rounded-lg border">
          {checks.map((check, index) => (
            <li
              key={`${check.keyId}-${index}`}
              className="grid min-w-0 gap-2 p-3"
            >
              <p
                className={
                  check.status === "valid"
                    ? "text-sm font-medium"
                    : "text-sm font-medium text-destructive"
                }
              >
                {messages[check.status]}
              </p>
              <dl className="grid min-w-0 gap-2 text-sm">
                <div className="grid min-w-0 gap-0.5">
                  <dt className="text-muted-foreground">{messages.keyId}</dt>
                  <dd className="font-mono wrap-anywhere">
                    <bdi>{check.keyId}</bdi>
                  </dd>
                </div>
                {check.fingerprint && (
                  <div className="grid min-w-0">
                    <dt className="text-muted-foreground">
                      {messages.fingerprint}
                    </dt>
                    <dd className="flex min-w-0 flex-wrap items-center gap-2">
                      <code className="min-w-0 wrap-anywhere">
                        <bdi>
                          {check.fingerprint.match(/.{1,4}/g)?.join(" ")}
                        </bdi>
                      </code>
                      <ToolCopyButton
                        value={check.fingerprint}
                        copyLabel={messages.copyFingerprint}
                        copiedLabel={messages.copied}
                        failedLabel={messages.copyFailed}
                        size="icon-sm"
                        className="size-11 shrink-0 sm:size-8"
                      />
                    </dd>
                  </div>
                )}
              </dl>
              {check.textMode && (
                <p className="text-sm text-muted-foreground">
                  {messages.textSignature}
                </p>
              )}
            </li>
          ))}
        </ul>
        {checks.some((check) => check.status === "valid") && (
          <p className="text-sm text-muted-foreground">{messages.trustHint}</p>
        )}
      </CardContent>
    </Card>
  )
}
