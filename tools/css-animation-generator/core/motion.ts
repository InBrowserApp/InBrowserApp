export const sliders = {
  x: [-48, 48, 1, "px"],
  y: [-48, 48, 1, "px"],
  rotate: [-360, 360, 5, "°"],
  scale: [50, 150, 1, "%"],
  opacity: [0, 100, 1, "%"],
  duration: [500, 5000, 100, "ms"],
} as const
export const properties = ["x", "y", "rotate", "scale", "opacity"] as const
export const easings = [
  "linear",
  "ease",
  "ease-in",
  "ease-out",
  "ease-in-out",
] as const
export const repeats = ["once", "loop", "alternate"] as const
export type Frame = Record<(typeof properties)[number], number>
export type Settings = {
  from: Frame
  to: Frame
  duration: number
  easing: (typeof easings)[number]
  repeat: (typeof repeats)[number]
}
const neutral = { x: 0, y: 0, rotate: 0, scale: 100, opacity: 100 }
export const presets = {
  slide: {
    from: { ...neutral, y: 40, opacity: 0 },
    to: neutral,
    duration: 800,
    easing: "ease-out",
    repeat: "once",
  },
  spin: {
    from: neutral,
    to: { ...neutral, rotate: 360 },
    duration: 1500,
    easing: "linear",
    repeat: "loop",
  },
  pulse: {
    from: neutral,
    to: { ...neutral, scale: 125 },
    duration: 900,
    easing: "ease-in-out",
    repeat: "alternate",
  },
  zoom: {
    from: { ...neutral, scale: 50 },
    to: neutral,
    duration: 700,
    easing: "ease-out",
    repeat: "once",
  },
} satisfies Record<string, Settings>
export function frame({ x, y, rotate, scale, opacity }: Frame) {
  return {
    transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale / 100})`,
    opacity: opacity / 100,
  }
}
export function cssFor({ from, to, duration, easing, repeat }: Settings) {
  function rule(key: string, state: Frame) {
    const { transform, opacity } = frame(state)
    return `  ${key} {
    transform: ${transform};
    opacity: ${opacity};
  }`
  }
  const iteration =
    repeat === "once"
      ? ""
      : repeat === "loop"
        ? " infinite"
        : " infinite alternate"
  return `@keyframes custom-motion {
${rule("from", from)}
${rule("to", to)}
}

@media (prefers-reduced-motion: no-preference) {
  .animated {
    animation: custom-motion ${duration}ms ${easing}${iteration} both;
  }
}`
}
