import type { Topology } from "../core/amplifier"

const resistor = "h 5 l 5 -6 l 7 12 l 7 -12 l 7 12 l 7 -12 l 7 12 l 5 -6 h 5"

function Schematic({ topology, label }: { topology: Topology; label: string }) {
  const follower = topology === "follower"
  const inverting = topology === "inverting"

  return (
    <svg
      role="img"
      aria-label={label}
      className="mx-auto block h-auto max-h-46 w-full max-w-115"
      viewBox="0 0 295 160"
      direction="ltr"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 138 66 L 138 142 L 222 104 Z M 222 104 H 273" />
        <circle cx="276" cy="104" r="3" />
        <path d="M 142 86 H 151 M 142 122 H 151 M 146.5 117.5 V 126.5" />
        <path d="M 17 122 H 138" />
        <circle cx="14" cy="122" r="3" />
        {!follower && (
          <>
            <circle cx="14" cy="86" r="3" />
            <path d={`M 17 86 H 45 ${resistor} H 138`} />
          </>
        )}
        <g className="text-blue-600 dark:text-sky-400">
          <path
            d={
              follower
                ? "M 138 86 H 121 V 34 H 245 V 104"
                : `M 121 86 V 34 H 156 ${resistor} H 245 V 104`
            }
          />
          <circle cx="245" cy="104" r="2.7" fill="currentColor" />
          {!follower && <circle cx="121" cy="86" r="2.7" fill="currentColor" />}
        </g>
      </g>
      <g fill="currentColor" textAnchor="middle" fontSize="13">
        <text x="17" y="112">
          {inverting ? "Vref" : "Vin"}
        </text>
        <text x="275" y="94">
          Vout
        </text>
        {!follower && (
          <>
            <text x="17" y="76">
              {inverting ? "Vin" : "Vref"}
            </text>
            <text x="72" y="73">
              {inverting ? "Rᵢₙ" : "Rg"}
            </text>
            <text x="182" y="22" className="fill-blue-600 dark:fill-sky-400">
              Rf
            </text>
          </>
        )}
      </g>
    </svg>
  )
}

export { Schematic }
