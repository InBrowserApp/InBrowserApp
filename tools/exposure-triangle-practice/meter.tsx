const ticks = [-3, -2, -1, 0, 1, 2, 3] as const
export const meterLimit = 3

function toPercent(ev: number) {
  return `${((ev + meterLimit) / (2 * meterLimit)) * 100}%`
}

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
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={-meterLimit}
      aria-valuemax={meterLimit}
      aria-valuenow={offset}
      aria-valuetext={valueText}
      dir="ltr"
      className="mx-3 h-14"
    >
      <div className="relative" aria-hidden="true">
        <span className="absolute inset-x-0 top-5 h-px bg-[#597087]" />
        {ticks.map((tick) => (
          <span
            key={tick}
            style={{ left: toPercent(tick) }}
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
          style={{ left: toPercent(offset) }}
        />
      </div>
    </div>
  )
}
