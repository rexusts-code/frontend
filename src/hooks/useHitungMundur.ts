import { useState, useEffect, useCallback } from 'react'

interface UseCountdownReturn {
  hours: number
  minutes: number
  seconds: number
  totalSeconds: number
  isExpired: boolean
  reset: () => void
}

export function useCountdown(targetDate: Date): UseCountdownReturn {
  const calculateTimeLeft = useCallback(() => {
    const difference = +targetDate - +new Date()
    return Math.max(0, difference)
  }, [targetDate])

  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [calculateTimeLeft])

  const totalSeconds = Math.floor(timeLeft / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const isExpired = timeLeft <= 0

  const reset = () => setTimeLeft(calculateTimeLeft())

  return { hours, minutes, seconds, totalSeconds, isExpired, reset }
}

export function useCountdownSeconds(
  initialSeconds: number,
  onComplete?: () => void
): UseCountdownReturn {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)

  useEffect(() => {
    if (secondsLeft <= 0) {
      onComplete?.()
      return
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [secondsLeft, onComplete])

  const hours = Math.floor(secondsLeft / 3600)
  const minutes = Math.floor((secondsLeft % 3600) / 60)
  const seconds = secondsLeft % 60
  const isExpired = secondsLeft <= 0

  const reset = () => setSecondsLeft(initialSeconds)

  return {
    hours,
    minutes,
    seconds,
    totalSeconds: secondsLeft,
    isExpired,
    reset,
  }
}
