"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import SpotlightCard from "@/components/reactbits/SpotlightCard"
import { clientProjects } from "@/data/projects"

// A spread across industries and both countries; the full list lives on /projects.
const PICKS = ["huxexped", "zoomcar-nepal", "the-hooker-lab", "lazy-mermaid-murals"]
const picks = PICKS.map((id) => clientProjects.find((p) => p.id === id)).filter((p) => p?.image) as typeof clientProjects

export default function SelectedWork() {
    return (
        <section className="mx-auto max-w-6xl px-5 py-20">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Selected work</p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Live for real clients</h2>
                    <p className="mt-2 max-w-xl text-gray-500">
                        A few of the products I&apos;ve built that are running in production today, plus many more delivered on
                        behalf of the company I&apos;ve worked for.
                    </p>
                </div>
                <Link
                    href="/projects"
                    className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gray-900 hover:text-blue-700"
                >
                    View all projects
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {picks.map((p, i) => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                    >
                        <Link href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="group block h-full">
                            <SpotlightCard
                                theme="light"
                                spotlightColor="rgba(37, 99, 235, 0.25)"
                                className="h-full !p-3"
                            >
                                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gray-100">
                                    <Image
                                        src={p.image!}
                                        alt={`${p.title} homepage`}
                                        fill
                                        sizes="(min-width: 768px) 560px, 100vw"
                                        className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                                    />
                                </div>
                                <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{p.title}</h3>
                                        <p className="text-sm text-gray-500">{p.tagline}</p>
                                        <p className="mt-2 flex items-center gap-1 text-xs font-medium text-gray-400">
                                            <MapPin className="h-3 w-3" /> {p.region} · {p.category}
                                        </p>
                                    </div>
                                    <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gray-200 text-gray-500 transition group-hover:border-gray-900 group-hover:bg-gray-900 group-hover:text-white">
                                        <ArrowUpRight className="h-4 w-4" />
                                    </span>
                                </div>
                            </SpotlightCard>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
