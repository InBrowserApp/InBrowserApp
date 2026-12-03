import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Clock3, FileText, TriangleAlert } from "@workspace/ui/icons"
import type English from "./messages/en.json"
import type { Profile } from "./read"
import exampleUrl from "./fixtures/example.mobileprovision?url&inline"

type Messages = Omit<
  typeof English,
  | "aboutTitle"
  | "about"
  | "signingTitle"
  | "signing"
  | "permissionsTitle"
  | "permissions"
>
type Input = Pick<File, "name" | "arrayBuffer">
type State =
  | { kind: "idle" }
  | { kind: "opening" | "error"; name: string }
  | { kind: "ready"; name: string; profile: Profile }

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [state, setState] = useState<State>({ kind: "idle" })
  const latest = useRef(0)

  async function open(input: Input) {
    const version = ++latest.current
    setState({ kind: "opening", name: input.name })
    try {
      const [{ readProfile }, bytes] = await Promise.all([
        import("./read"),
        input.arrayBuffer(),
      ])
      if (version === latest.current) {
        setState({
          kind: "ready",
          name: input.name,
          profile: readProfile(bytes),
        })
      }
    } catch {
      if (version === latest.current)
        setState({ kind: "error", name: input.name })
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <FileDropPicker
        name={state.kind === "idle" ? "" : state.name}
        accept=".mobileprovision"
        formats=".mobileprovision"
        icon={FileText}
        labels={m}
        example={{
          label: m.example,
          onClick: () => {
            void open({
              name: "demo.mobileprovision",
              arrayBuffer: async () => (await fetch(exampleUrl)).arrayBuffer(),
            })
          },
        }}
        onFile={open}
      />
      {state.kind === "opening" && (
        <p
          className="flex items-center gap-2 px-1 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner aria-hidden="true" />
          {m.opening}
        </p>
      )}
      {state.kind === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      )}
      {state.kind === "ready" && (
        <ProfileDetails
          key={latest.current}
          profile={state.profile}
          m={m}
          lang={lang}
        />
      )}
    </div>
  )
}

function ProfileDetails({
  profile,
  m,
  lang,
}: {
  profile: Profile
  m: Messages
  lang: string
}) {
  const date = new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  })
  const list = new Intl.ListFormat(lang)
  const count = new Intl.NumberFormat(lang)
  const expired = profile.expires.getTime() <= Date.now()
  const identifiers: [string, string | undefined, boolean?][] = [
    [m.teamId, list.format(profile.teamIds)],
    [m.bundleId, profile.bundleId, profile.bundleId?.includes("*")],
    [m.appId, profile.appId],
    [m.uuid, profile.uuid],
    [m.created, profile.created && date.format(profile.created)],
    [m.platforms, list.format(profile.platforms)],
  ]

  return (
    <>
      <section
        aria-labelledby="profile-overview"
        className="overflow-hidden rounded-xl border bg-card text-card-foreground"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b p-4 sm:p-6">
          <div className="min-w-0">
            <h2
              id="profile-overview"
              dir="auto"
              className="text-lg font-semibold wrap-anywhere"
            >
              {profile.name || m.overview}
            </h2>
            {profile.teamName && (
              <p
                dir="auto"
                className="mt-1 text-sm wrap-anywhere text-muted-foreground"
              >
                {profile.teamName}
              </p>
            )}
          </div>
          <div className="rounded-md bg-muted/65 px-3 py-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock3 className="size-3.5" aria-hidden="true" />
              {m.expires}
              {expired && (
                <span className="font-semibold text-destructive">
                  {m.expired}
                </span>
              )}
            </div>
            <time
              dateTime={profile.expires.toISOString()}
              dir="auto"
              className="mt-1 block text-sm font-semibold tabular-nums"
            >
              {date.format(profile.expires)}
            </time>
          </div>
        </div>
        <dl className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
          {identifiers.map(([label, value, wildcard]) =>
            value ? (
              <div key={label} className="min-w-0">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 flex flex-wrap items-baseline gap-2 text-xs font-medium wrap-anywhere sm:text-sm">
                  <bdi>{value}</bdi>
                  {wildcard && (
                    <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                      {m.wildcard}
                    </span>
                  )}
                </dd>
              </div>
            ) : null
          )}
        </dl>
        {profile.allDevices ? (
          <p className="border-t px-4 py-3 text-sm sm:px-6">
            {m.devices} · {m.allDevices}
          </p>
        ) : profile.devices.length > 0 ? (
          <details className="border-t px-4 py-3 text-sm sm:px-6">
            <summary className="cursor-pointer font-medium">
              {m.devices} ({count.format(profile.devices.length)})
            </summary>
            <ul className="mt-3 space-y-2">
              {profile.devices.map((device, index) => (
                <li key={index}>
                  <bdi className="font-mono text-xs wrap-anywhere">
                    {device}
                  </bdi>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </section>
      <section
        aria-labelledby="profile-entitlements"
        className="overflow-hidden rounded-xl border bg-card text-card-foreground"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4 sm:px-6">
          <h2 id="profile-entitlements" className="text-lg font-semibold">
            {m.entitlements}
          </h2>
          {profile.entitlements.length > 0 && (
            <ToolCopyButton
              value={profile.entitlementPlist}
              copyLabel={m.copyEntitlements}
              copiedLabel={m.copied}
              size="default"
              className="h-auto min-h-11 max-w-full py-2 whitespace-normal sm:min-h-8"
            />
          )}
        </div>
        {profile.entitlements.length > 0 ? (
          <dl className="divide-y">
            {profile.entitlements.map(({ key, value }) => (
              <div
                key={key}
                className="grid gap-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:px-6"
              >
                <dt className="min-w-0 self-center font-mono text-xs wrap-anywhere sm:text-sm">
                  <bdi>{key}</bdi>
                </dt>
                <dd
                  dir="ltr"
                  className="min-w-0 rounded-md bg-muted/60 px-3 py-2 font-mono text-xs wrap-anywhere whitespace-pre-wrap sm:text-sm"
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="p-4 text-sm text-muted-foreground sm:px-6">
            {m.emptyEntitlements}
          </p>
        )}
      </section>
    </>
  )
}
