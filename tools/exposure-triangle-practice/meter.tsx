const ticks = [-3, -2, -1, 0, 1, 2, 3] as const

export function ExposureMeter({
  label,
  offset,
  valueText,
  formatTick,
}: {
  label: string
  offset: number
  valueText: string
  formatTick: (tick: number) => string
}) {
  const value = Math.max(-3, Math.min(3, offset))
  const position = ((value + 3) / 6) * 100

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={-3}
      aria-valuemax={3}
      aria-valuenow={value}
      aria-valuetext={valueText}
      dir="ltr"
      className="mx-3 h-14"
    >
      <div className="relative" aria-hidden="true">
        <span className="absolute inset-x-0 top-5 h-px bg-[#597087]" />
        {ticks.map((tick) => (
          <span
            key={tick}
            style={{ left: `${((tick + 3) / 6) * 100}%` }}
            className="absolute top-3 flex -translate-x-1/2 flex-col items-center gap-1.5"
          >
            <span
              className={
                tick === 0 ? "h-4 w-0.5 bg-[#eaf0f7]" : "h-4 w-px bg-[#97aec5]"
              }
            />
            <span className="font-mono text-xs text-[#cedbeb]">
              {formatTick(tick)}
            </span>
          </span>
        ))}
        <span
          className="absolute top-0 -translate-x-1/2 border-x-[5px] border-t-8 border-x-transparent border-t-[#83e1ef]"
          style={{ left: `${position}%` }}
        />
      </div>
    </div>
  )
}
