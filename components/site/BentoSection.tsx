"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"

export interface BentoItem {
    title: string
    description: ReactNode
    href?: string
}

/**
 * Dark full-bleed section with a bento grid of cards (rows alternate narrow/wide),
 * a light-weight display heading and a ruled eyebrow. Cards with `href` become links;
 * without one the arrow is a hover affordance only.
 */
export default function BentoSection({
    id,
    eyebrow,
    title,
    description,
    items,
    className = "",
}: {
    id?: string
    eyebrow: string
    title: string
    description?: ReactNode
    items: BentoItem[]
    className?: string
}) {
    // 12-col rows alternating 5/7 then 7/5, so the grid never looks like a plain table.
    const span = (i: number) => {
        const row = Math.floor(i / 2)
        const first = i % 2 === 0
        const narrow = row % 2 === 0 ? first : !first
        const lastAlone = i === items.length - 1 && items.length % 2 === 1
        if (lastAlone) return "lg:col-span-12"
        return narrow ? "lg:col-span-5" : "lg:col-span-7"
    }

    return (
        <section id={id} className={`relative scroll-mt-24 overflow-hidden bg-sky-950 py-20 text-white md:py-28 ${className}`}>
            <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative mx-auto max-w-6xl px-5">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl"
                >
                    <p className="flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
                        <span className="h-px w-6 bg-emerald-400" />
                        {eyebrow}
                    </p>
                    <h2 className="mt-5 font-sans text-4xl font-normal leading-[1.1] tracking-tight md:text-5xl">{title}</h2>
                    {description && <p className="mt-5 max-w-2xl font-sans text-base text-sky-100/70 md:text-lg">{description}</p>}
                </motion.div>

                <div className="mt-12 grid gap-5 lg:grid-cols-12">
                    {items.map((item, i) => {
                        const body = (
                            <>
                                <h3 className="font-sans text-2xl font-light tracking-tight md:text-[1.9rem]">{item.title}</h3>
                                <div className="mt-6 flex items-end justify-between gap-6">
                                    <p className="max-w-md font-sans text-sm leading-relaxed text-sky-100/60">{item.description}</p>
                                    <span
                                        aria-hidden
                                        className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition duration-300 group-hover:rotate-45 group-hover:border-emerald-400 group-hover:bg-emerald-400 group-hover:text-sky-950"
                                    >
                                        <ArrowUpRight className="h-5 w-5" />
                                    </span>
                                </div>
                            </>
                        )
                        const cls = `group flex h-full flex-col justify-between rounded-2xl bg-white/[0.05] p-6 ring-1 ring-sky-300/10 transition duration-300 hover:bg-white/[0.09] hover:ring-emerald-400/30 md:p-7`
                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.5, delay: Math.min(i * 0.07, 0.35) }}
                                className={span(i)}
                            >
                                {item.href ? (
                                    <Link href={item.href} className={cls}>
                                        {body}
                                    </Link>
                                ) : (
                                    <div className={cls}>{body}</div>
                                )}
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
