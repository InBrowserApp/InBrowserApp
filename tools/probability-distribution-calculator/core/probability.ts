import { dbinom, dpois, pbinom, pnorm, ppois } from "lib-r-math.js"
type Distribution =
  | { kind: "normal"; mean: number; deviation: number }
  | { kind: "binomial"; trials: number; success: number }
  | { kind: "poisson"; rate: number }

type Event =
  | { kind: "atMost" | "atLeast" | "exactly"; lower: number }
  | { kind: "between"; lower: number; upper: number }

type DistributionFunctions = {
  center: number
  tail: (value: number, upper: boolean) => number
  exact: (value: number) => number
}

function standardize(value: number, center: number, spread: number) {
  const difference = value - center
  return Number.isFinite(difference)
    ? difference / spread
    : value / spread - center / spread
}

function probabilityFromTail(compute: (log: boolean) => number) {
  const value = compute(false)
  return value === 0 ? Math.exp(compute(true)) : value
}

function functions(distribution: Distribution): DistributionFunctions {
  switch (distribution.kind) {
    case "normal": {
      const { mean, deviation } = distribution
      return {
        center: mean,
        tail: (value, upper) => {
          const z = standardize(value, mean, deviation)
          return probabilityFromTail((log) => pnorm(z, 0, 1, !upper, log))
        },
        exact: () => 0,
      }
    }
    case "binomial": {
      const { trials, success } = distribution
      return {
        center: trials * success,
        tail: (value, upper) =>
          probabilityFromTail((log) =>
            pbinom(value, trials, success, !upper, log)
          ),
        exact: (value) =>
          probabilityFromTail((log) => dbinom(value, trials, success, log)),
      }
    }
    case "poisson": {
      const { rate } = distribution
      return {
        center: rate,
        tail: (value, upper) =>
          probabilityFromTail((log) => ppois(value, rate, !upper, log)),
        exact: (value) => probabilityFromTail((log) => dpois(value, rate, log)),
      }
    }
  }
}

function narrowNormalInterval(
  distribution: Extract<Distribution, { kind: "normal" }>,
  lower: number,
  upper: number
) {
  const width = standardize(upper, lower, distribution.deviation)
  if (width <= 0 || width > 0.001) return null
  const start = standardize(lower, distribution.mean, distribution.deviation)
  const density = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
  // Integrate directly when subtracting nearly equal tails would lose digits.
  const averageDensity =
    (density(start) + 4 * density(start + width / 2) + density(start + width)) /
    6
  return width * averageDensity
}

function evaluate(distribution: Distribution, event: Event) {
  const { center, tail, exact } = functions(distribution)
  const { lower } = event
  const beforeLower = distribution.kind === "normal" ? lower : lower - 1
  const interval = (upper: number) =>
    lower >= center
      ? tail(beforeLower, true) - tail(upper, true)
      : tail(upper, false) - tail(beforeLower, false)

  function massAtBound() {
    const mass = exact(lower)
    // For tiny discrete masses the tails may still distinguish adjacent values.
    return mass === 0 && distribution.kind !== "normal" ? interval(lower) : mass
  }

  switch (event.kind) {
    case "atMost":
      return tail(lower, false)
    case "atLeast":
      return tail(beforeLower, true)
    case "exactly":
      return massAtBound()
    case "between": {
      const { upper } = event
      if (lower === upper) return massAtBound()
      if (distribution.kind === "normal") {
        const narrow = narrowNormalInterval(distribution, lower, upper)
        if (narrow !== null) return narrow
      }
      return interval(upper)
    }
  }
}

function probability(distribution: Distribution, event: Event) {
  return Math.min(1, Math.max(0, evaluate(distribution, event)))
}

export { probability }
export type { Distribution, Event }
