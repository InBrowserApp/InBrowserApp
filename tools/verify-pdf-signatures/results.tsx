import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { useEffect, useId, useRef, type ReactNode } from "react"

import {
  ChevronDown,
  Check,
  TriangleAlert,
  X,
  Clock3,
  Shield,
} from "@workspace/ui/icons"
import type { Messages, SignatureResult } from "./types"

const styles = {
  intact: {
    icon: Check,
    color:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
  changed: {
    icon: Clock3,
    color: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
  invalid: { icon: X, color: "bg-destructive/10 text-destructive" },
  unsupported: { icon: TriangleAlert, color: "bg-muted text-muted-foreground" },
  unreadable: { icon: TriangleAlert, color: "bg-muted text-muted-foreground" },
}

function Detail({ label, children }: { label: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <div className="min-w-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium wrap-anywhere">{children}</dd>
    </div>
  )
}

function Entry({
  result,
  number,
  dates,
  messages: m,
}: {
  result: SignatureResult
  number: string
  dates: Intl.DateTimeFormat
  messages: Messages
}) {
  const { status, field, format, timestamp, recordedAt, certificate } = result
  const { icon: Icon, color } = styles[status]
  const title = m[timestamp ? "timestamp" : "signature"].replace(
    "{number}",
    number
  )
  return (
    <li className="min-w-0 rounded-lg border bg-card text-card-foreground">
      <div className="flex items-start gap-3 p-4">
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${color}`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm wrap-anywhere text-muted-foreground">
            {title}
            {certificate?.holder && (
              <>
                {" "}
                · <bdi>{certificate.holder}</bdi>
              </>
            )}
          </p>
          <h3 className="mt-0.5 font-semibold">{m[status]}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {m[`${status}Detail`]}
          </p>
        </div>
      </div>
      <div className="px-4 pb-3">
        <ToolCopyButton
          value={[
            title,
            m[status],
            m[`${status}Detail`],
            certificate?.holder,
            recordedAt && Number.isFinite(recordedAt.getTime())
              ? dates.format(recordedAt)
              : "",
            certificate?.fingerprint,
          ]
            .filter(Boolean)
            .join("\n")}
          ariaLabel={`${m.copyReport} · ${title}`}
          copyLabel={m.copyReport}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
        />
      </div>
      {(field || format || recordedAt || certificate) && (
        <details className="group border-t">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 text-sm font-medium outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            {m.details}
            <ChevronDown
              className="size-4 shrink-0 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <dl className="grid gap-x-6 gap-y-3 px-4 pt-1 pb-4 text-sm sm:grid-cols-2">
            <Detail label={m.field}>{field && <bdi>{field}</bdi>}</Detail>
            <Detail label={m.format}>
              {format && <bdi dir="ltr">{format}</bdi>}
            </Detail>
            <Detail label={m[timestamp ? "timestampTime" : "signedAt"]}>
              {recordedAt &&
                Number.isFinite(recordedAt.getTime()) &&
                dates.format(recordedAt)}
            </Detail>
            {certificate && (
              <>
                <Detail label={m.holder}>
                  {certificate.holder && <bdi>{certificate.holder}</bdi>}
                </Detail>
                <Detail label={m.issuer}>
                  {certificate.issuer && <bdi>{certificate.issuer}</bdi>}
                </Detail>
                <Detail label={m.validFrom}>
                  {dates.format(certificate.validFrom)}
                </Detail>
                <Detail label={m.validUntil}>
                  {dates.format(certificate.validUntil)}
                </Detail>
                <div className="sm:col-span-2">
                  <Detail label={m.fingerprint}>
                    <bdi dir="ltr" className="font-mono text-xs">
                      {certificate.fingerprint}
                    </bdi>
                  </Detail>
                </div>
              </>
            )}
          </dl>
        </details>
      )}
    </li>
  )
}

export function SignatureResults({
  lang,
  messages: m,
  results,
  title,
  sample,
  previous,
}: {
  lang: string
  messages: Messages
  results: SignatureResult[]
  title: string
  sample: boolean
  previous: boolean
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const headingId = useId()
  const trustId = `${headingId}-trust`
  const numbers = new Intl.NumberFormat(lang)
  const dates = new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
    timeStyle: "short",
  })
  useEffect(() => {
    if (sample && document.activeElement === document.body) {
      heading.current?.focus()
    }
  }, [sample])

  return (
    <section aria-labelledby={headingId} className="grid min-w-0 gap-3">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2
          ref={heading}
          id={headingId}
          aria-describedby={trustId}
          tabIndex={sample ? -1 : undefined}
          className="text-base font-semibold"
        >
          {title}
        </h2>
        {sample && (
          <span className="text-sm text-muted-foreground">{m.sampleBadge}</span>
        )}
        {previous && (
          <span className="text-sm font-medium text-muted-foreground">
            {m.previousResult}
          </span>
        )}
      </div>
      <p
        id={trustId}
        className="flex items-start gap-2 text-sm text-muted-foreground"
      >
        <Shield className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{m.trust}</span>
      </p>
      <ul className="grid min-w-0 gap-3">
        {results.map((result, index) => (
          <Entry
            key={index}
            result={result}
            number={numbers.format(index + 1)}
            dates={dates}
            messages={m}
          />
        ))}
      </ul>
    </section>
  )
}
