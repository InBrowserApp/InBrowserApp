const methodStyles: Record<string, string> = {
  GET: "bg-sky-500/15 text-sky-800 dark:text-sky-300",
  POST: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  PUT: "bg-amber-500/15 text-amber-900 dark:text-amber-300",
  PATCH: "bg-violet-500/15 text-violet-800 dark:text-violet-300",
  DELETE: "bg-rose-500/15 text-rose-800 dark:text-rose-300",
}

export function Method({ method }: { method: string }) {
  return (
    <span
      dir="ltr"
      className={`inline-flex shrink-0 rounded-sm px-1.5 py-0.5 font-mono text-xs font-semibold ${methodStyles[method] ?? "bg-muted text-foreground"}`}
    >
      {method}
    </span>
  )
}
