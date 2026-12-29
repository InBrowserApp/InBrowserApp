import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { UsersRound } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { groups, type Result, type Report, type Group } from "./core/compare"
import type en from "./messages/en.json"

type Props = { lang: string; messages: typeof en }
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const pageSize = 100

function example() {
  return [
    new File(
      [
        JSON.stringify(
          ["sam", "lee", "echo.studio"].map((value) => ({
            string_list_data: [{ value }],
          }))
        ),
      ],
      "followers_1.json"
    ),
    new File(
      [
        JSON.stringify({
          relationships_following: [
            "sam",
            "alex",
            "river_7",
            "echo.studio",
          ].map((title) => ({ title })),
        }),
      ],
      "following.json"
    ),
  ]
}
export default function Client({ lang, messages: m }: Props) {
  const picker = useRef<HTMLButtonElement>(null)
  const [state, setState] = useState<{
    name: string
    data: Result | "loading"
  }>()
  const { run, cancel } = useWorkerTask<File[], Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(files: File[]) {
    const name =
      files[0]!.name +
      (files.length > 1
        ? " (+" + (files.length - 1).toLocaleString(lang) + ")"
        : "")
    setState({ name, data: "loading" })
    run(
      files,
      (data) => setState({ name, data }),
      () => setState({ name, data: "invalid" })
    )
  }
  function clear() {
    cancel()
    setState(undefined)
    picker.current?.focus()
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 text-sm">
      <FileDropPicker
        compactName
        name={state?.name ?? ""}
        accept=".json,.zip"
        formats="ZIP · JSON"
        icon={UsersRound}
        labels={m}
        buttonRef={picker}
        example={{ label: m.example, onClick: () => open(example()) }}
        onFiles={open}
      />
      {state && (
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {typeof state.data === "string" ? (
              <p
                role={state.data === "loading" ? "status" : "alert"}
                className={
                  state.data === "loading"
                    ? "text-muted-foreground"
                    : "text-destructive"
                }
              >
                {m[state.data]}
              </p>
            ) : (
              <div className="flex flex-wrap gap-x-5 gap-y-1 tabular-nums">
                <span>
                  {m.followers}{" "}
                  <strong>
                    {(
                      state.data.onlyFollowers.length + state.data.mutual.length
                    ).toLocaleString(lang)}
                  </strong>
                </span>
                <span>
                  {m.following}{" "}
                  <strong>
                    {(
                      state.data.onlyFollowing.length + state.data.mutual.length
                    ).toLocaleString(lang)}
                  </strong>
                </span>
              </div>
            )}
            <Button variant="ghost" className={action} onClick={clear}>
              {m.clear}
            </Button>
          </div>
          {typeof state.data !== "string" && (
            <Results data={state.data} messages={m} lang={lang} />
          )}
        </section>
      )}
    </div>
  )
}
function Results({ data, lang, messages: m }: Props & { data: Report }) {
  const [group, setGroup] = useState<Group>("onlyFollowing")
  const [search, setSearch] = useState("")
  const [limit, setLimit] = useState(pageSize)
  const term = search.trim().replace(/^@/, "").toLowerCase()
  const names = term
    ? data[group].filter((name) => name.includes(term))
    : data[group]
  return (
    <>
      <div className="grid gap-1 rounded-lg bg-muted p-1 sm:grid-cols-3">
        {groups.map((key) => (
          <Button
            key={key}
            variant={key === group ? "default" : "ghost"}
            className={action + " justify-between"}
            aria-pressed={key === group}
            onClick={() => {
              if (key === group) return
              setGroup(key)
              setLimit(pageSize)
            }}
          >
            {m[key]}
            <span className="tabular-nums">
              {data[key].length.toLocaleString(lang)}
            </span>
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Input
          type="search"
          autoComplete="off"
          spellCheck={false}
          dir="auto"
          className="min-h-10 min-w-0 flex-[1_1_14rem] md:text-base"
          aria-label={m.search}
          placeholder={m.search}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setLimit(pageSize)
          }}
        />
        <ToolCopyButton
          key={group + search}
          disabled={!names.length}
          value={() => names.join("\n")}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          className={action}
          variant="default"
        />
      </div>
      {names.length ? (
        <ul
          key={group + search}
          aria-label={m[group]}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in browsers that skip scroll containers.
          tabIndex={0}
          className="grid max-h-80 grid-cols-1 gap-x-5 gap-y-2 overflow-auto rounded-lg border p-3 focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-2 lg:grid-cols-3"
        >
          {names.slice(0, limit).map((name) => (
            <li key={name}>
              <bdi dir="ltr">@{name}</bdi>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="text-center text-muted-foreground">
          {term ? m.noMatch : m.empty}
        </p>
      )}
      {names.length > pageSize && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <bdi
            dir="ltr"
            role="status"
            className="text-muted-foreground tabular-nums"
          >
            {Math.min(limit, names.length).toLocaleString(lang)} /{" "}
            {names.length.toLocaleString(lang)}
          </bdi>
          {limit < names.length && (
            <Button
              variant="outline"
              className={action}
              onClick={() => setLimit(limit + pageSize)}
            >
              {m.more}
            </Button>
          )}
        </div>
      )}
      <p className="text-sm text-muted-foreground">{m.note}</p>
    </>
  )
}
