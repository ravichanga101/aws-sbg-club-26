// Events data
// Edit this file to update the Events section and the /events/[slug] detail pages —
// no component changes needed.
//
// Images: drop photos into `public/<Event Name>/` and reference them relative to
// /public (e.g. "/AWS Roots/Group_Photo.jpeg"). `cover` is the card/hero image;
// `gallery` is shown on the detail page.
//
// Upcoming vs Past: set `date` (YYYY-MM-DD). Events dated today or later show under
// "Upcoming"; earlier ones under "Past". For multi-day/ongoing events, also set
// `startDate` (YYYY-MM-DD) so it displays an "Ongoing" badge while active. If `date`
// is unknown, set `status` instead.

export type Speaker = {
  name: string
  title: string
  image?: string
  bio?: string
  linkedin?: string
}

export type Organizer = {
  name: string
  role: string
}

export type ClubEvent = {
  /** URL slug → /events/<slug> */
  slug: string
  title: string
  tagline: string
  /** YYYY-MM-DD */
  date?: string
  /** Optional YYYY-MM-DD start date for ongoing multi-day events (used alongside `date`). */
  startDate?: string
  /** Optional custom date display (e.g. for multi-week bootcamps). */
  dateLabel?: string
  /** Used only when `date` is missing (or `"ongoing"` to force ongoing while `date >= today`). */
  status?: "upcoming" | "ongoing" | "past"
  time?: string
  mode: "In-person" | "Online" | "Hybrid"
  venue?: string
  category: string
  cover: string
  /** CSS object-position for the cover image, e.g. "center 30%". */
  coverPosition?: string
  poster?: string
  description: string[]
  highlights: string[]
  tags: string[]
  speakers: Speaker[]
  organizers?: Organizer[]
  gallery: string[]
  /** Registration link — shown as the primary CTA for upcoming events. */
  registerUrl?: string
}

const ORGANIZERS_2026: Organizer[] = [
  { name: "Dr. Purvi Prajapati", role: "Convenor · HOD, CSPIT IT" },
  { name: "Prof. Ravi Patel", role: "Faculty Coordinator · CSPIT IT" },
  { name: "Diya Prajapati", role: "Student Coordinator · Group Leader" },
]

export const EVENTS: ClubEvent[] = [
  {
    slug: "aws-saa-exam-bootcamp",
    title: "AWS Solutions Architect Associate Exam Bootcamp",
    tagline: "Master core AWS architecture & ace the SAA-C03 exam",
    startDate: "2026-11-14",
    date: "2027-01-02",
    dateLabel: "14 Nov 2026 – 2 Jan 2027 (Every Saturday)",
    time: "10:30 AM – 11:30 AM IST · Live Q&A: 11:30 AM – 11:45 AM IST",
    mode: "Online",
    venue: "Meetup Online",
    category: "Bootcamp",
    cover: "/SAA Exam Bootcamp/cover.jpg",
    coverPosition: "center center",
    description: [
      "An ongoing weekly bootcamp covering key concepts and services across the AWS ecosystem to prepare you for the AWS Solutions Architect – Associate (SAA-C03) certification exam.",
      "Sessions run every Saturday from 10:30 AM – 11:30 AM IST, followed by a live Q&A from 11:30 AM – 11:45 AM IST.",
    ],
    highlights: [
      "AWS Foundations, Account Security & Identity Management",
      "VPC, Hybrid Networking & Edge Services",
      "Compute Services, Storage Solutions & Databases",
      "High Availability, Scalability, Monitoring & Automation",
      "Containers, Serverless Computing & SAA-C03 Exam Preparation",
    ],
    tags: ["SAA-C03", "Solutions Architect", "Bootcamp", "AWS Certification"],
    speakers: [
      {
        name: "Shashank Chinchli",
        title: "AWS User Group Co-Lead | Former AWS Solutions Architect",
        image: "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.13 PM.jpeg",
      },
    ],
    organizers: ORGANIZERS_2026,
    gallery: ["/SAA Exam Bootcamp/cover.jpg"],
    registerUrl:
      "https://www.meetup.com/aws-sbg-at-charotar-university-of-science-and-technology/?eventOrigin=home_groups_you_are_in",
  },
  {
    slug: "agentverse-unleashing-genai-with-aws",
    title: "AgentVerse: Unleashing GenAI with AWS",
    tagline: "Deploying AWS services with Generative AI",
    date: "2026-11-04",
    time: "10:00 AM IST",
    mode: "Online",
    venue: "Google Meet",
    category: "Hands-on Workshop",
    cover: "/AgentVerse/cover.jpg",
    coverPosition: "center 35%",
    description: [
      "A hands-on online workshop focused on understanding how to deploy AWS services using Generative AI.",
      "Participants explored practical GenAI-powered cloud deployment workflows live with the speaker.",
    ],
    highlights: [
      "Understanding how to deploy an AWS service using Generative AI",
      "Hands-on live workshop walkthrough",
      "Interactive online session on Google Meet",
    ],
    tags: ["GenAI", "AWS", "Hands-on Workshop", "Cloud Deployment"],
    speakers: [
      {
        name: "Shubham Londhe",
        title: "Cloud Expert",
        image: "/AgentVerse/Shubham_Londhe_speaker.jpg",
        linkedin: "https://www.linkedin.com/in/shubhamlondhe1996/",
      },
    ],
    organizers: ORGANIZERS_2026,
    gallery: ["/AgentVerse/cover.jpg"],
  },
  {
    slug: "first-step-into-aws",
    title: "First Step into AWS",
    tagline: "Your first step into the cloud",
    date: "2026-10-09",
    time: "09:15 AM – 11:30 AM",
    mode: "In-person",
    venue: "CHARUSAT Campus",
    category: "Speaker Session",
    cover: "/First step into AWS/IMG_5370.JPG",
    coverPosition: "center 45%",
    description: [
      "Our first session of the year was an introduction to cloud computing and Amazon Web Services: what the cloud is, and why teams of every size now build on it instead of running their own servers.",
      "From there we moved to AWS itself: what it is, the main kinds of services it offers, and how a first-year student's project idea can become a real product running on AWS.",
    ],
    highlights: [
      "Introduction to AWS and its global infrastructure",
      "Overview of core AWS services: compute, storage, databases and AI",
      "What you can build with AWS as a student",
      "Live Q&A with the audience",
    ],
    tags: ["Cloud 101", "AWS Basics", "Beginner Friendly"],
    speakers: [
      {
        name: "Dr. Sanket Suthar",
        title: "Faculty Coordinator · CSPIT IT",
        image: "/First step into AWS/Sanket_Suthar_speaker.jpg",
        linkedin: "https://www.linkedin.com/in/dr-sanket-suthar/",
      },
    ],
    organizers: ORGANIZERS_2026,
    gallery: [
      "/First step into AWS/IMG_5370.JPG",
      "/First step into AWS/IMG_5377_web.jpg",
      "/First step into AWS/IMG_5357.JPG",
      "/First step into AWS/IMG_5376.JPG",
    ],
  },
  {
    slug: "the-golden-stack",
    title: "The Golden Stack",
    tagline: "Skills, Certs & Cloud Leadership",
    date: "2025-12-19", 
    time: "01:30 PM – 03:30 PM",
    mode: "In-person",
    venue: "CHARUSAT Campus",
    category: "Speaker Session",
    cover: "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.15 PM.jpeg",
    coverPosition: "center 40%",
    poster: "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.15 PM (1).jpeg",
    description: [
      "An afternoon mapping out the AWS Certification journey — which certs to pursue, in what order, and how they translate into real cloud roles.",
      "The session went beyond exam prep into hands-on workshops, hackathon awareness, mentorship and the leadership skills that help builders grow inside cloud teams.",
    ],
    highlights: [
      "AWS Certification roadmap from Foundational to Professional",
      "Hands-on workshop walkthroughs",
      "Hackathon awareness and how to get started",
      "Mentorship and cloud leadership insights",
    ],
    tags: ["AWS Certifications", "Career", "Leadership"],
    speakers: [
      {
        name: "Mr. Shashank Chinchli",
        title: "AWS Expert & Cloud Architect",
        image: "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.13 PM.jpeg",
      },
    ],
    organizers: [
      { name: "Dr. Purvi Prajapati", role: "Convenor · HOD, CSPIT IT" },
      { name: "Dr. Sanket Suthar", role: "Faculty Coordinator · CSPIT IT" },
      { name: "Jiya Thakkar", role: "Student Coordinator · Cloud Captain" },
    ],
    gallery: [
      "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.15 PM.jpeg",
      "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.13 PM.jpeg",
      "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.14 PM.jpeg",
      "/The Golden Stack/WhatsApp Image 2026-09-30 at 12.47.14 PM (1).jpeg",
    ],
  },
  {
    slug: "terraform-triumphs",
    title: "Terraform Triumphs",
    tagline: "Infrastructure as Code, from first file to running EC2",
    date: "2025-10-04", 
    mode: "Online",
    venue: "Live webinar on Zoom",
    category: "Webinar",
    cover: "/Terraform Triumphs/WhatsApp Image 2026-09-30 at 12.47.15 PM (2).jpeg",
    description: [
      "A live online session on Infrastructure as Code: why teams stop clicking through the console and start describing their infrastructure in version-controlled files.",
      "We followed a Terraform config from an EC2 instance definition to a deployed server, then handed off to Ansible to install and configure the application on top.",
    ],
    highlights: [
      "IaC fundamentals and why they matter",
      "Provisioning Amazon EC2 with Terraform",
      "Terraform vs Ansible — provisioning vs configuration management",
      "Live Q&A with attendees",
    ],
    tags: ["Terraform", "Ansible", "Amazon EC2", "IaC"],
    speakers: [
      // TODO: replace with the speaker's full name and title
      { name: "Speaker Name", title: "Cloud & DevOps Speaker" },
    ],
    organizers: [
      { name: "Sanket Suthar", role: "Cloud Lead" },
      { name: "Jiya Thakkar", role: "Cloud Captain" },
    ],
    gallery: [
      "/Terraform Triumphs/WhatsApp Image 2026-09-30 at 12.47.15 PM (2).jpeg",
      "/Terraform Triumphs/WhatsApp Image 2026-09-30 at 12.47.16 PM.jpeg",
    ],
  },
  {
    slug: "aws-roots",
    title: "AWS Roots",
    tagline: "Where every cloud builder starts",
    date: "2025-07-21", 
    mode: "In-person",
    venue: "CHARUSAT Campus",
    category: "Community Session",
    cover: "/AWS Roots/WhatsApp Image 2026-09-30 at 12.47.12 PM.jpeg",
    coverPosition: "center 35%",
    description: [
      "Our foundational session introducing students to AWS and cloud computing — what the cloud is, the core services, and how to start building on it.",
      "A packed auditorium, an AWS Roots word-puzzle challenge, open Q&A, and the volunteer team that made it happen.",
    ],
    highlights: [
      "Cloud computing and AWS fundamentals",
      "AWS Roots word-puzzle challenge",
      "Open Q&A with the audience",
      "Meet the AWS Cloud Club volunteer team",
    ],
    tags: ["AWS Basics", "Cloud 101", "Community"],
    speakers: [
      // TODO: replace with the speaker's full name and title
      { name: "Speaker Name", title: "AWS Cloud Club CHARUSAT" },
    ],
    gallery: [
      "/AWS Roots/WhatsApp Image 2026-09-30 at 12.47.12 PM.jpeg",
      "/AWS Roots/WhatsApp Image 2026-09-30 at 12.47.11 PM (1).jpeg",
      "/AWS Roots/Group_Photo.jpeg",
    ],
  },
]

// Helpers

function todayISO() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function isOngoing(event: Pick<ClubEvent, "date" | "startDate" | "status">) {
  const today = todayISO()
  if (event.date) {
    if (event.date < today) return false
    if (event.startDate) return event.startDate <= today
    return event.status === "ongoing"
  }
  return event.status === "ongoing"
}

export function isUpcoming(event: Pick<ClubEvent, "date" | "startDate" | "status">) {
  if (isOngoing(event)) return false
  if (event.date) return event.date >= todayISO()
  return event.status === "upcoming"
}

/** Upcoming & Ongoing: soonest first. Past: most recent first (undated keep file order). */
export function splitEvents(events: ClubEvent[] = EVENTS) {
  const upcoming = events.filter(isUpcoming).sort((a, b) => (a.date ?? "9").localeCompare(b.date ?? "9"))
  const ongoing = events.filter(isOngoing).sort((a, b) => (a.date ?? "9").localeCompare(b.date ?? "9"))
  const past = events
    .filter((e) => !isUpcoming(e) && !isOngoing(e))
    .sort((a, b) => (a.date && b.date ? b.date.localeCompare(a.date) : 0))
  return { upcoming, ongoing, past }
}

export function getEvent(slug: string) {
  return EVENTS.find((e) => e.slug === slug)
}

export function formatEventDate(event: ClubEvent) {
  if (event.dateLabel) return event.dateLabel
  if (!event.date) return "Date TBA"
  return new Date(`${event.date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}
