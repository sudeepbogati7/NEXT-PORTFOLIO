"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Bot, Calendar } from "lucide-react"
import { SiLinux } from "react-icons/si"
import { PageHeader, SectionHeading } from "@/components/site/PageHeader"
import SpotlightCard from "@/components/reactbits/SpotlightCard"
import BentoSection from "@/components/site/BentoSection"
import CountUp from "@/components/reactbits/CountUp"
import { certifications } from "@/data/certifications"
import { coreGroups, intro, softSkills, toolGroups, type Tech } from "./skills-data"

const MONTHS: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, March: 2, Apr: 3, April: 3, May: 4, Jun: 5, June: 5,
    Jul: 6, July: 6, Aug: 7, Sep: 8, Sept: 8, Oct: 9, Nov: 10, Dec: 11,
}
const dateKey = (d: string) => {
    const [m, y] = d.split(" ")
    return Number(y) * 12 + (MONTHS[m] ?? 0)
}
const sortedCerts = [...certifications].sort((a, b) => dateKey(b.date) - dateKey(a.date))

const techCount = [...coreGroups, ...toolGroups].reduce((n, g) => n + g.items.length, 0)

const reveal = (i = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.5, delay: Math.min(i * 0.06, 0.3) },
})

function TechLogo({ tech, size = 28 }: { tech: Tech; size?: number }) {
    if (tech.icon === "linux") return <SiLinux style={{ width: size, height: size }} className="text-gray-800" />
    if (tech.icon === "ai") return <Bot style={{ width: size, height: size }} className="text-emerald-600" />
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={tech.logo} alt="" width={size} height={size} loading="lazy" className="object-contain" style={{ width: size, height: size }} />
}

export default function Skills() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
            <main className="mx-auto max-w-6xl px-4 py-24">
                <PageHeader
                    eyebrow="Skills"
                    title="The stack I build and ship with"
                    description={
                        <div className="space-y-3">
                            {intro.map((p) => (
                                <p key={p.slice(0, 20)}>{p}</p>
                            ))}
                        </div>
                    }
                >
                    {[
                        ["#stack", "Tech stack"],
                        ["#soft-skills", "Soft skills"],
                        ["#certifications", "Certifications"],
                    ].map(([href, label]) => (
                        <a
                            key={href}
                            href={href}
                            className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
                        >
                            {label}
                        </a>
                    ))}
                </PageHeader>

                {/* Stats */}
                <motion.dl
                    {...reveal()}
                    className="mx-auto mb-24 grid max-w-2xl grid-cols-3 divide-x divide-gray-200 rounded-2xl border border-gray-200 bg-white py-5 text-center shadow-sm"
                >
                    {[
                        { value: techCount, suffix: "+", label: "Technologies" },
                        { value: certifications.length, suffix: "", label: "Certifications" },
                        { value: softSkills.length, suffix: "", label: "Core soft skills" },
                    ].map((s) => (
                        <div key={s.label} className="flex flex-col gap-1">
                            <dt className="order-2 text-xs font-medium uppercase tracking-wide text-gray-500">{s.label}</dt>
                            <dd className="order-1 font-sans text-3xl font-bold tabular-nums text-gray-900">
                                <CountUp to={s.value} duration={1.4} suffix={s.suffix} />
                            </dd>
                        </div>
                    ))}
                </motion.dl>

                {/* Tech stack */}
                <section id="stack" className="scroll-mt-28">
                    <SectionHeading
                        eyebrow="Tech stack"
                        title="Full stack, end to end"
                        description="From the interface to the infrastructure, these are the tools I reach for on client work."
                    />

                    <div className="grid gap-6 lg:grid-cols-2">
                        {coreGroups.map((group, gi) => (
                            <motion.div key={group.id} {...reveal(gi)}>
                                <SpotlightCard theme="light" spotlightColor="rgba(37, 99, 235, 0.18)" className="h-full !p-6">
                                    <div className="mb-5 flex items-baseline justify-between">
                                        <h3 className="text-xl font-bold text-gray-900">{group.title}</h3>
                                        <span className="text-xs font-medium uppercase tracking-wider text-gray-400">{group.blurb}</span>
                                    </div>
                                    <ul className="divide-y divide-gray-100">
                                        {group.items.map((t) => (
                                            <li key={t.name} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gray-100 bg-gray-50">
                                                    <TechLogo tech={t} size={24} />
                                                </span>
                                                <div>
                                                    <p className="font-semibold text-gray-900">{t.name}</p>
                                                    <p className="text-sm leading-relaxed text-gray-500">{t.description}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </SpotlightCard>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {toolGroups.map((group, gi) => (
                            <motion.div key={group.id} {...reveal(gi)}>
                                <SpotlightCard theme="light" spotlightColor="rgba(37, 99, 235, 0.18)" className="h-full !p-5">
                                    <h3 className="font-bold text-gray-900">{group.title}</h3>
                                    <p className="mb-4 text-xs font-medium uppercase tracking-wider text-gray-400">{group.blurb}</p>
                                    <ul className="grid grid-cols-3 gap-2">
                                        {group.items.map((t) => (
                                            <li
                                                key={t.name}
                                                title={t.name}
                                                className="group flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-gray-50/70 px-1 py-3 transition hover:-translate-y-0.5 hover:border-gray-200 hover:bg-white hover:shadow-sm"
                                            >
                                                <TechLogo tech={t} size={26} />
                                                <span className="w-full truncate text-center text-[11px] font-medium text-gray-600">{t.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </SpotlightCard>
                            </motion.div>
                        ))}
                    </div>
                </section>

            </main>

            {/* Soft skills */}
            <BentoSection
                id="soft-skills"
                eyebrow="Soft skills"
                title="How I work with people"
                description="Strong soft skills make communication, teamwork and problem-solving work in software development. They complement the technical side and help me adapt to new challenges."
                items={[
                    ...softSkills.map((s) => ({ title: s.name, description: s.description })),
                    {
                        title: "Why it matters in tech",
                        description:
                            "In collaborative teams, technical skill alone isn’t enough. Communicating well, working together and adapting to changing requirements matter just as much for a project to succeed.",
                    },
                ]}
            />

            <div className="mx-auto max-w-6xl px-4 pb-24 pt-24">
                {/* Certifications */}
                <section id="certifications" className="scroll-mt-28">
                    <SectionHeading
                        eyebrow="Certifications"
                        title="Verified credentials"
                        description="Industry-recognised credentials in software engineering, cloud and cybersecurity. Each one links to its verification."
                    />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {sortedCerts.map((c, i) => (
                            <motion.a
                                key={c.credentialLink}
                                href={c.credentialLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                {...reveal(i % 3)}
                                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <span className="grid h-12 w-20 place-items-center rounded-xl border border-gray-100 bg-gray-50 px-2">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={c.logo} alt={c.issuer} loading="lazy" className="max-h-8 w-auto max-w-full object-contain" />
                                    </span>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                                        <Calendar className="h-3 w-3" /> {c.date}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-bold leading-snug text-gray-900">{c.title.trim()}</h3>
                                <p className="mt-1 text-sm text-gray-500">{c.issuer}</p>
                                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-700 group-hover:text-blue-900">
                                    Verify credential
                                    <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                            </motion.a>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <motion.section
                    {...reveal()}
                    className="mt-28 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gray-900 px-8 py-10 text-center md:flex-row md:text-left"
                >
                    <div>
                        <h2 className="text-2xl font-bold text-white">See this stack in production</h2>
                        <p className="mt-1 text-gray-400">Live client products built with these tools, for businesses in Nepal and New Zealand.</p>
                    </div>
                    <Link
                        href="/projects"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-blue-50"
                    >
                        View projects
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>
                </motion.section>
            </div>
        </div>
    )
}
