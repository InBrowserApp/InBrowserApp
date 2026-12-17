import { useEffect, useState } from "react"

export function useLocalTime(seconds: boolean) {
  const [now, setNow] = useState<Date>()
  useEffect(() => {
    const interval = seconds ? 1000 : 60000
    let timeout: number
    function refresh() {
      window.clearTimeout(timeout)
      if (document.hidden) return
      const time = new Date()
      setNow(time)
      timeout = window.setTimeout(
        refresh,
        interval - (time.getTime() % interval)
      )
    }
    refresh()
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [seconds])
  return now
}
