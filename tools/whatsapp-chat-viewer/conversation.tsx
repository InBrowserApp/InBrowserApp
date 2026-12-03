import { Fragment } from "react"

import { dateOf } from "./core/transcript"
import type { DateOrder, Message } from "./core/transcript"

type Props = {
  lang: string
  messages: readonly Message[]
  dateOrder: DateOrder
  keyword?: RegExp
}

function highlight(text: string, keyword: RegExp | undefined) {
  if (!keyword) return text
  return text.split(keyword).map((part, index) =>
    index % 2 ? (
      <mark
        className="rounded-sm bg-amber-200 text-amber-950 dark:bg-amber-300"
        key={index}
      >
        {part}
      </mark>
    ) : (
      part
    )
  )
}

function Conversation({ lang, messages, dateOrder, keyword }: Props) {
  const format = { calendar: "gregory", timeZone: "UTC" } as const
  const day = new Intl.DateTimeFormat(lang, { ...format, dateStyle: "full" })
  const time = new Intl.DateTimeFormat(lang, { ...format, timeStyle: "short" })
  const seconds = new Intl.DateTimeFormat(lang, {
    ...format,
    timeStyle: "medium",
  })

  return (
    <ol className="mx-auto grid max-w-3xl gap-3 print:mx-0 print:block print:max-w-none">
      {messages.map((message, index) => {
        const date = dateOf(message, dateOrder)
        const timestamp = `${date}T${message.time}`
        const dateChanged =
          index === 0 || date !== dateOf(messages[index - 1]!, dateOrder)
        return (
          <Fragment key={message.id}>
            {dateChanged && (
              <li className="my-1 flex items-center gap-3 print:mt-5 print:mb-2 print:break-after-avoid">
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-border print:hidden"
                />
                <time
                  dateTime={date}
                  className="rounded-full border border-border bg-background px-3 py-1 text-center text-xs font-medium text-foreground print:border-0 print:bg-transparent print:p-0 print:text-sm print:text-black"
                >
                  {day.format(new Date(date))}
                </time>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-border print:hidden"
                />
              </li>
            )}
            <li
              className={
                message.sender
                  ? "w-fit max-w-[min(100%,65ch)] min-w-28 rounded-xl rounded-ss-sm border border-border bg-background px-3.5 py-2.5 shadow-xs print:mb-3 print:w-auto print:max-w-none print:break-inside-avoid print:border-0 print:bg-transparent print:p-0 print:shadow-none"
                  : "px-2 py-1 text-center text-muted-foreground print:mb-3 print:break-inside-avoid print:p-0 print:text-start print:text-black"
              }
            >
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-xs print:text-[10pt]">
                {message.sender && (
                  <bdi className="min-w-0 font-semibold break-all text-teal-800 dark:text-teal-300 print:text-black dark:print:text-black">
                    {message.sender}
                  </bdi>
                )}
                <time
                  dateTime={timestamp}
                  className="text-muted-foreground print:text-neutral-700"
                >
                  {(message.time.length > 5 ? seconds : time).format(
                    new Date(timestamp + "Z")
                  )}
                </time>
              </div>
              <p
                dir="auto"
                className="text-start text-sm leading-relaxed [overflow-wrap:anywhere] break-words whitespace-pre-wrap print:text-[11pt]"
              >
                {highlight(message.text, keyword)}
              </p>
            </li>
          </Fragment>
        )
      })}
    </ol>
  )
}

export { Conversation }
