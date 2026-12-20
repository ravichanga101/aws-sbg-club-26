"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Lock } from "lucide-react"
import { getRegisterLinks, type ClubEvent } from "@/data/events"

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e676]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080c14]"

/** True once the event's registration deadline (if any) has passed. Starts false so the server HTML shows the buttons. */
function useRegistrationClosed(deadline?: string) {
  const [closed, setClosed] = useState(false)
  useEffect(() => {
    if (!deadline) return
    const target = Date.parse(deadline)
    const check = () => setClosed(Date.now() >= target)
    check()
    const id = window.setInterval(check, 15_000)
    return () => window.clearInterval(id)
  }, [deadline])
  return closed
}

type Props = {
  event: ClubEvent
  /** "card" renders inline pills inside a flex row; "sidebar" renders full-width stacked buttons. */
  variant: "card" | "sidebar"
}

export function EventRegistration({ event, variant }: Props) {
  const links = getRegisterLinks(event)
  const closed = useRegistrationClosed(event.registrationDeadline)
  if (links.length === 0) return null

  if (closed) {
    const pill = (
      <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-6 font-semibold text-slate-400">
        <Lock className="h-4 w-4" aria-hidden="true" />
        Registration closed
      </span>
    )
    return variant === "sidebar" ? <div className="flex flex-col [&>span]:w-full">{pill}</div> : pill
  }

  const buttons = links.map((link, i) => {
    const primary = i === 0
    const base =
      variant === "sidebar"
        ? "flex min-h-11 w-full items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200"
        : "inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold transition-colors duration-200"
    const tone = primary
      ? "bg-[#00e676] text-[#080c14] hover:bg-emerald-400" +
        (variant === "sidebar" ? " shadow-[0_0_20px_rgba(0,230,118,0.35)] hover:shadow-[0_0_28px_rgba(0,230,118,0.5)]" : "")
      : "border border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
    return (
      <a
        key={link.url}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${tone} ${focusRing}`}
      >
        {link.label}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    )
  })

  if (variant === "card") {
    return (
      <>
        {buttons}
        {event.registrationNote && (
          <p className="basis-full text-xs text-amber-200/90">{event.registrationNote}</p>
        )}
      </>
    )
  }
  return (
    <div className="space-y-3">
      {buttons}
      {event.registrationNote && <p className="text-xs leading-relaxed text-amber-200/90">{event.registrationNote}</p>}
    </div>
  )
}

export default EventRegistration
