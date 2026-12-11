import { EVENTS } from "@/data/events"
import { SITE_URL } from "@/lib/site"

export default function sitemap() {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...EVENTS.map((event) => ({
      url: `${SITE_URL}/events/${event.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
