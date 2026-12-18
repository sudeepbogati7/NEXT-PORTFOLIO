"use client"

import { forwardRef, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Briefcase, Check, Globe, Lock, MapPin } from "lucide-react"
import { clientProjects, type Category, type ClientProject } from "@/data/projects"

const hostname = (url: string) => new URL(url).hostname.replace(/^www\./, "")

const allProjects = clientProjects
const stats = [
    { value: `${allProjects.length}+`, label: "Live products" },
    { value: `${new Set(allProjects.map((p) => p.region)).size}`, label: "Countries" },
    { value: `${new Set(allProjects.map((p) => p.category)).size}+`, label: "Industries" },
]

function LiveBadge() {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live
        </span>
    )
}

function Meta({ region, category }: { region: string; category: string }) {
    return (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-500">
            <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {region}
            </span>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <span>{category}</span>
        </div>
    )
}

function TechList({ items }: { items: string[] }) {
    if (!items.length) return null
    return (
        <ul className="flex flex-wrap gap-1.5">
            {items.map((t) => (
                <li key={t} className="rounded-md border border-gray-200 bg-white px-2 py-0.5 font-mono text-[11px] text-gray-600">
                    {t}
                </li>
            ))}
        </ul>
    )
}

/** Screenshot inside a minimal browser window, with the real domain in the address bar. */
function BrowserFrame({
    url,
    children,
    className = "",
}: {
    url: string
    children: React.ReactNode
    className?: string
}) {
    return (
        <div className={`overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${className}`}>
            <div className="flex items-center gap-3 border-b border-gray-100 bg-gray-50/80 px-3 py-2">
                <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] text-gray-500 ring-1 ring-gray-200">
                    <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
                    <span className="truncate">{hostname(url)}</span>
                </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">{children}</div>
        </div>
    )
}

function Placeholder({ title, url }: { title: string; url: string }) {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-50 via-white to-blue-100 text-center">
            <Globe className="h-8 w-8 text-sky-400" />
            <span className="font-semibold text-gray-700">{title}</span>
            <span className="text-xs text-gray-400">{hostname(url)}</span>
        </div>
    )
}

const ProjectCard = forwardRef<HTMLElement, { project: ClientProject; index: number }>(function ProjectCard(
    { project, index },
    ref
) {
    return (
        <motion.article
            ref={ref}
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
            className="group relative flex flex-col"
        >
            {/* soft brand-coloured glow on hover */}
            <div
                className={`pointer-events-none absolute -inset-2 rounded-[1.75rem] bg-gradient-to-br ${project.accent} opacity-0 blur-xl transition duration-500 group-hover:opacity-100`}
            />
            <div className="relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white/90 p-4 backdrop-blur transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
                    <BrowserFrame url={project.liveUrl}>
                        {project.image ? (
                            <Image
                                src={project.image}
                                alt={`${project.title} homepage`}
                                fill
                                sizes="(min-width: 768px) 560px, 100vw"
                                className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                            />
                        ) : (
                            <Placeholder title={project.title} url={project.liveUrl} />
                        )}
                    </BrowserFrame>
                </Link>

                <div className="flex flex-1 flex-col gap-4 px-1 pb-1 pt-5">
                    <div className="flex items-start justify-between gap-3">
                        <Meta region={project.region} category={project.category} />
                        <LiveBadge />
                    </div>

                    <div>
                        <h3 className="text-xl font-bold tracking-tight text-gray-900">{project.title}</h3>
                        <p className="text-sm font-medium text-gray-500">{project.tagline}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-gray-600">{project.description}</p>

                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                        {project.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-1.5 text-xs text-gray-600">
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                                {h}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-gray-100 pt-4">
                        <TechList items={project.technologies} />
                        <Link
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900"
                        >
                            Visit site
                            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </motion.article>
    )
})

export default function Projects() {
    const categories = useMemo(
        () => ["All", ...Array.from(new Set(clientProjects.map((p) => p.category)))] as ("All" | Category)[],
        []
    )
    const [filter, setFilter] = useState<"All" | Category>("All")
    const visible = filter === "All" ? clientProjects : clientProjects.filter((p) => p.category === filter)

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
            <main className="mx-auto max-w-6xl px-4 py-24">
                {/* Hero */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Client work · In production
                    </span>
                    <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Products running for <span className="text-blue-600">real clients</span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-500">
                        Every project here is live, serving real customers and real data, for businesses in Nepal and New Zealand.
                    </p>
                    <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2 text-sm text-blue-900">
                        <Briefcase className="h-4 w-4 shrink-0 text-blue-600" />
                        Plus many more projects I&apos;ve delivered on behalf of the company I&apos;ve worked for, not listed here.
                    </p>

                    <dl className="mx-auto mt-10 grid max-w-lg grid-cols-3 divide-x divide-gray-200 rounded-2xl border border-gray-200 bg-white py-4 shadow-sm">
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col-reverse">
                                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{s.label}</dt>
                                <dd className="font-sans text-3xl font-bold tabular-nums text-gray-900">{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                </motion.header>

                {/* Client projects */}
                <section>
                    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">Client projects</h2>
                            <p className="mt-1 text-gray-500">Designed, built and shipped end to end.</p>
                        </div>
                        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by industry">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    role="tab"
                                    aria-selected={filter === c}
                                    onClick={() => setFilter(c)}
                                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition ${
                                        filter === c ? "text-white" : "text-gray-600 hover:text-gray-900"
                                    }`}
                                >
                                    {filter === c && (
                                        <motion.span
                                            layoutId="filter-pill"
                                            className="absolute inset-0 rounded-full bg-gray-900"
                                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                        />
                                    )}
                                    <span className="relative">{c}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <motion.div layout className="grid gap-8 md:grid-cols-2">
                        <AnimatePresence mode="popLayout">
                            {visible.map((p, i) => (
                                <ProjectCard key={p.id} project={p} index={i} />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </section>

                {/* CTA */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mt-24 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gray-900 px-8 py-10 text-center md:flex-row md:text-left"
                >
                    <div>
                        <h2 className="text-2xl font-bold text-white">Have a product to build?</h2>
                        <p className="mt-1 text-gray-400">I take on a few client projects at a time, from first design to launch.</p>
                    </div>
                    <Link
                        href="/contact"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-blue-50"
                    >
                        Start a project
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>
                </motion.section>

            </main>
        </div>
    )
}
