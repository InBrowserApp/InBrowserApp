export const orders = ["left", "right", "top", "bottom"] as const
export type Order = (typeof orders)[number]
export function direction(order: Order) {
  return {
    horizontal: order === "top" || order === "bottom",
    reverse: order === "right" || order === "bottom",
  }
}
