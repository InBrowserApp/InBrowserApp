import type { Request } from "./core/har"

const site = "https://shop.example"

function request(
  path: string,
  duration: number,
  transfer: number,
  status = 200
): Request {
  return { method: "GET", url: `${site}${path}`, duration, transfer, status }
}

export const beforeExample = [
  request("/products", 145, 16200),
  request("/api/products?limit=24", 120, 18432),
  request("/images/spring-sale.webp", 165, 56200),
  request("/assets/checkout.js", 210, 86000),
  request("/api/shipping", 95, 1500),
  request("/assets/logo.svg", 20, 1800),
]

export const afterExample = [
  request("/products", 132, 15700),
  request("/api/products?limit=24", 340, 39128),
  request("/images/summer-sale.webp", 248, 83100),
  request("/assets/checkout.js", 278, 102000),
  request("/api/shipping", 130, 620, 503),
  request("/assets/logo.svg", 20, 1800),
]
