import { useEffect, useMemo, useState, type RefObject } from "react"
import { defaultViewport, height, width } from "./viewport"

export function useViewport(
  svg: RefObject<SVGSVGElement | null>,
  fullscreen: boolean
) {
  const [size, setSize] = useState({ width, height })
  useEffect(() => {
    const element = svg.current!
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      const { width, height } = entry.contentRect
      if (width && height) setSize({ width, height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [svg])
  return useMemo(() => {
    const scale = Math.min(size.width / width, size.height / height)
    if (!fullscreen) return { box: defaultViewport, pixelScale: scale }
    const w = size.width / scale
    const h = size.height / scale
    return {
      box: { x: (width - w) / 2, y: (height - h) / 2, width: w, height: h },
      pixelScale: scale,
    }
  }, [fullscreen, size])
}
