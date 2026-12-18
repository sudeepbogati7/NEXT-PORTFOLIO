"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import BlurText from "@/components/reactbits/BlurText"

/**
 * Shared opening block for every inner page, so they all start the same way:
 * eyebrow → headline → one-paragraph intro, plus optional actions underneath.
 */
export function PageHeader({
    eyebrow,
    title,
    description,
    children,
    align = "center",
}: {
    eyebrow: string
    title: string
    description?: ReactNode
    children?: ReactNode
    align?: "center" | "left"
}) {
    const centered = align === "center"
    return (
        <header className={`mb-16 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
            <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700"
            >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                {eyebrow}
            </motion.span>
            <h1 className="sr-only">{title}</h1>
            <div aria-hidden className="mt-5 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                <BlurText
                    text={title}
                    animateBy="words"
                    delay={60}
                    trigger="load"
                    className={centered ? "justify-center" : "justify-start"}
                />
            </div>
            {description && (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    className="mt-4 text-lg leading-relaxed text-gray-500"
                >
                    {description}
                </motion.div>
            )}
            {children && (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                    className={`mt-8 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}
                >
                    {children}
                </motion.div>
            )}
        </header>
    )
}

/** Heading for a section inside a page. */
export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-10 max-w-2xl"
        >
            {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">{eyebrow}</p>}
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">{title}</h2>
            {description && <p className="mt-2 text-gray-500">{description}</p>}
        </motion.div>
    )
}
