import { useEffect, useState } from 'react'

export function useCounter(target: number, duration = 1200) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null

    const step = (timestamp: number) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [target, duration])

  return value
}
