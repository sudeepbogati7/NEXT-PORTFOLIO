// Client work: live products running in production with real users and real data.
// Tech tags were checked against what each live site serves. Add anything that
// isn't visible from the outside (backend, CMS, payments, hosting).

export type Region = "Nepal" | "New Zealand"

export type Category = "Fintech" | "Travel & Tourism" | "Mobility" | "Sports & Coaching" | "Creative"

export interface ClientProject {
    id: string
    title: string
    client: string
    region: Region
    category: Category
    year: string
    tagline: string
    description: string
    highlights: string[]
    technologies: string[]
    image?: string // homepage screenshot in /public/clients; a placeholder is drawn when missing
    liveUrl: string
    accent: string // tailwind gradient stops used for the card glow
}

export const clientProjects: ClientProject[] = [
    {
        id: "ekarchukta",
        title: "eKarchukta",
        client: "eKarchukta.com",
        region: "Nepal",
        category: "Fintech",
        year: "2025",
        tagline: "Online tax clearance certificates",
        description:
            "Tax clearance portal for salaried and multi-salaried employees, high-net-worth professionals, freelancers and digital nomads. Clients upload documents, track their case in real time and get expert guidance through compliance.",
        highlights: ["Multi-profile onboarding", "Secure document handling", "Real-time case tracking"],
        technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Django REST Framework"],
        image: "/ekarchukta/1.png",
        liveUrl: "https://ekarchukta.com/",
        accent: "from-violet-300/40 to-sky-300/30",
    },
    {
        id: "huxexped",
        title: "HUX EXPED",
        client: "HUX EXPED",
        region: "Nepal",
        category: "Travel & Tourism",
        year: "2025",
        tagline: "Offbeat Himalayan expeditions",
        description:
            "Booking platform for a Nepali–New Zealand outfit running small-group, guided expeditions into restricted and least-trodden regions: Kanchenjunga, Dolpo, Makalu, Nar Phu, Upper Mustang and 6,000–7,000 m peaks.",
        highlights: ["Trek & expedition search", "Multi-currency pricing", "Customer accounts and trip personalisation"],
        technologies: ["Next.js"],
        image: "/clients/huxexped.webp",
        liveUrl: "https://huxexped.com/",
        accent: "from-lime-300/40 to-emerald-400/30",
    },
    {
        id: "paradise-adventure",
        title: "Paradise Adventure",
        client: "Paradise Adventure Nepal",
        region: "Nepal",
        category: "Travel & Tourism",
        year: "2025",
        tagline: "Luxury trekking across Nepal, Tibet & Bhutan",
        description:
            "Luxury travel site for treks, mountaineering expeditions and private journeys across Nepal, Tibet and Bhutan, with hand-selected lodges, local guides and fully customisable itineraries.",
        highlights: ["Multi-country trip catalogue", "Itinerary search", "Customer login"],
        technologies: ["Next.js"],
        image: "/clients/paradise.webp",
        liveUrl: "https://paradiseadventurenepal.com/",
        accent: "from-orange-300/40 to-amber-400/30",
    },
    {
        id: "zoomcar-nepal",
        title: "Zoom Car Nepal",
        client: "Zoom Car Nepal Pvt. Ltd.",
        region: "Nepal",
        category: "Mobility",
        year: "2025",
        tagline: "Rent a car, hire a driver or self-drive",
        description:
            "Car rental platform covering the whole country: rent a car, hire a driver or self-drive, with one-way and round-trip bookings, transparent NPR pricing and 24×7 support.",
        highlights: ["One-way & round-trip booking flow", "Three rental modes", "Live fleet listing"],
        technologies: ["Tailwind CSS"],
        image: "/clients/zoomcar.webp",
        liveUrl: "https://zoomcarnepal.com.np/",
        accent: "from-fuchsia-300/40 to-purple-400/30",
    },
    {
        id: "chandika-auto-rental",
        title: "Chandika Auto Rental",
        client: "Chandika Auto Rental",
        region: "Nepal",
        category: "Mobility",
        year: "2025",
        tagline: "Vehicle rental in Nepal",
        description: "Vehicle rental platform for Chandika Auto Rental.",
        highlights: ["Vehicle booking", "Fleet listing"],
        technologies: [],
        liveUrl: "https://chandikaautorental.com.np/",
        accent: "from-sky-300/40 to-blue-400/30",
    },
    {
        id: "the-hooker-lab",
        title: "The Hooker Lab",
        client: "Kurt Eklund",
        region: "New Zealand",
        category: "Sports & Coaching",
        year: "2025",
        tagline: "Specialist rugby hooker coaching",
        description:
            "Coaching brand for professional hooker Kurt Eklund: throwing, lineout, scrummaging, mental skills and leadership for players, schools, clubs and unions across New Zealand, with an online programme.",
        highlights: ["Session booking & enquiries", "Online programme registration", "Services for players, schools and clubs"],
        technologies: ["Next.js", "Tailwind CSS"],
        image: "/clients/hookerlab.webp",
        liveUrl: "https://www.thehookerlab.co.nz/",
        accent: "from-red-300/40 to-rose-500/30",
    },
    {
        id: "lazy-mermaid-murals",
        title: "The Lazy Mermaid Murals",
        client: "Sarah Cornish",
        region: "New Zealand",
        category: "Creative",
        year: "2025",
        tagline: "Large-scale mural art in Tauranga",
        description:
            "Portfolio and lead-generation site for mural artist Sarah Cornish: large-scale murals, interactive floor art and branded pieces for businesses, councils and public spaces.",
        highlights: ["Project gallery", "Service & process pages", "Enquiry flow"],
        technologies: ["Next.js", "Tailwind CSS"],
        image: "/clients/lazymermaid.webp",
        liveUrl: "https://www.thelazymermaidmurals.com/",
        accent: "from-pink-300/40 to-teal-300/30",
    },
    {
        id: "pera-gibbs-movement",
        title: "Pera Gibbs Movement",
        client: "Pera Gibbs",
        region: "New Zealand",
        category: "Sports & Coaching",
        year: "2025",
        tagline: "Strength, conditioning & rugby skills",
        description:
            "Coaching site for a national-level strength and conditioning coach in Auckland, offering programs from self-managed plans to fully tailored weekly support and in-person sessions.",
        highlights: ["Program tiers & pricing", "Athlete applications", "Testimonials"],
        technologies: ["Next.js", "Tailwind CSS"],
        image: "/clients/peragibbs.webp",
        liveUrl: "https://www.peragibbsmovement.com/",
        accent: "from-blue-300/40 to-indigo-400/30",
    },
]
