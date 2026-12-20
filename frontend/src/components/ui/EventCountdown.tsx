"use client"

import { useEffect, useState } from "react"
import { Timer } from "lucide-react"
import type { ClubEvent } from "@/data/events"

type Phase = { label: string; target: number }

function getPhase(event: Pick<ClubEvent, "registrationDeadline" | "eventStart">, now: number): Phase | null {
  const deadline = event.registrationDeadline ? Date.parse(event.registrationDeadline) : NaN
  const start = event.eventStart ? Date.parse(event.eventStart) : NaN
  if (!Number.isNaN(deadline) && now < deadline) return { label: "Registration closes in", target: deadline }
  if (!Number.isNaN(start) && now < start) return { label: "Event starts in", target: start }
  return null
}

function split(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

const pad = (n: number) => String(n).padStart(2, "0")

/**
 * Counts down to the registration deadline, then to the event start.
 * Renders nothing on the server and until both dates have passed, so there is no hydration mismatch.
 */
export function EventCountdown({
  event,
  compact = false,
}: {
  event: Pick<ClubEvent, "registrationDeadline" | "eventStart">
  compact?: boolean
}) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    const first = window.setTimeout(tick, 0)
    const id = window.setInterval(tick, 1000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [])

  if (now === null) return null
  const phase = getPhase(event, now)
  if (!phase) return null
  const { days, hours, minutes, seconds } = split(phase.target - now)

  if (compact) {
    return (
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200" role="timer">
        <Timer className="h-4 w-4" aria-hidden="true" />
        <span>
          {phase.label} {days}d {pad(hours)}h {pad(minutes)}m
        </span>
      </p>
    )
  }

  const units = [
    { value: String(days), label: "Days" },
    { value: pad(hours), label: "Hours" },
    { value: pad(minutes), label: "Minutes" },
    { value: pad(seconds), label: "Seconds" },
  ]
  return (
    <div role="timer" aria-label={`${phase.label} ${days} days ${hours} hours ${minutes} minutes`} className="space-y-2">
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
        <Timer className="h-4 w-4" aria-hidden="true" />
        {phase.label}
      </p>
      <div className="flex gap-2 sm:gap-3">
        {units.map((u) => (
          <div
            key={u.label}
            className="min-w-[64px] rounded-xl border border-emerald-500/30 bg-[#0d1322]/80 px-3 py-2 text-center backdrop-blur-md sm:min-w-[76px]"
          >
            <div className="text-2xl font-extrabold tabular-nums text-white sm:text-3xl" aria-hidden="true">
              {u.value}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EventCountdown
