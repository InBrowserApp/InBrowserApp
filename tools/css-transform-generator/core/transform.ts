export const controls = [
  ["rotate", -180, 180, 1, "°"],
  ["scale", 0.25, 2, 0.05, "×"],
  ["x", -120, 120, 1, "px"],
  ["y", -120, 120, 1, "px"],
  ["skewX", -45, 45, 1, "°"],
  ["skewY", -45, 45, 1, "°"],
] as const

export const origins = [
  "topLeft",
  "top",
  "topRight",
  "left",
  "center",
  "right",
  "bottomLeft",
  "bottom",
  "bottomRight",
] as const

export const reset = {
  rotate: 0,
  scale: 1,
  x: 0,
  y: 0,
  skewX: 0,
  skewY: 0,
  origin: 4,
}

export function compose({
  rotate,
  scale,
  x,
  y,
  skewX,
  skewY,
  origin,
}: typeof reset) {
  const functions = []
  if (x || y) functions.push(`translate(${x}px, ${y}px)`)
  if (rotate) functions.push(`rotate(${rotate}deg)`)
  if (skewX) functions.push(`skewX(${skewX}deg)`)
  if (skewY) functions.push(`skewY(${skewY}deg)`)
  if (scale !== 1) functions.push(`scale(${scale})`)
  const transform = functions.join(" ") || "none"
  const left = (origin % 3) * 50 + "%"
  const top = Math.floor(origin / 3) * 50 + "%"
  const transformOrigin = left + " " + top
  return {
    transform,
    transformOrigin,
    css: `transform: ${transform};\ntransform-origin: ${transformOrigin};`,
    pivot: { left: `calc(${left} + ${x}px)`, top: `calc(${top} + ${y}px)` },
  }
}
