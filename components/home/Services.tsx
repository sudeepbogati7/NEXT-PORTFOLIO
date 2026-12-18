"use client"

import BentoSection from "@/components/site/BentoSection"

// Every card maps to work that is live today (see /projects).
const services = [
    {
        title: "Booking & Travel Platforms",
        description:
            "Trip catalogues, search, multi-currency pricing and customer accounts for trekking and expedition companies.",
        href: "/projects",
    },
    {
        title: "Rental & Mobility Systems",
        description: "One-way and round-trip booking flows, fleet listings and driver hire for car rental businesses.",
        href: "/projects",
    },
    {
        title: "SaaS & Fintech Portals",
        description:
            "Secure document handling, real-time case tracking and dashboards, like the eKarchukta tax clearance portal.",
        href: "/projects",
    },
    {
        title: "Brand & Coaching Websites",
        description: "Fast, polished sites with bookings and enquiry flows for coaches, artists and small businesses.",
        href: "/projects",
    },
]

export default function Services() {
    return (
        <BentoSection
            eyebrow="What I build"
            title="Software that runs real businesses"
            description="From first design to production: web platforms built, shipped and maintained for clients in Nepal and New Zealand."
            items={services}
        />
    )
}
