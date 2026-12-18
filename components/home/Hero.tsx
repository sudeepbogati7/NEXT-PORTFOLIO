"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Copy, Globe, MapPin, Shield } from "lucide-react"
import DotGrid from "@/components/reactbits/DotGrid"
import BlurText from "@/components/reactbits/BlurText"
import RotatingText from "@/components/reactbits/RotatingText"
import ShinyText from "@/components/reactbits/ShinyText"
import CountUp from "@/components/reactbits/CountUp"
import Magnet from "@/components/reactbits/Magnet"
import TiltedCard, { TiltedCardLayer } from "@/components/reactbits/TiltedCard"
import SocialLinks from "@/components/SocialLinks"
import { clientProjects } from "@/data/projects"

const DARK_WEB = "yehe256alulvglz6brpih7vybd5jebzy3mphnyorist2pqm22lhhakyd.onion"

const stats = [
    { value: clientProjects.length, suffix: "+", label: "Live client products" },
    { value: new Set(clientProjects.map((p) => p.region)).size, suffix: "", label: "Countries served" },
    { value: new Set(clientProjects.map((p) => p.category)).size, suffix: "+", label: "Industries" },
]

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function ProfileBack() {
    const [copied, setCopied] = useState(false)
    const copy = (e: React.MouseEvent) => {
        e.stopPropagation()
        navigator.clipboard.writeText(DARK_WEB)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="flex h-full w-full flex-col justify-between rounded-[inherit] bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 p-6 text-left text-white">
            <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Find me elsewhere</p>
                <p className="mt-2 text-sm text-slate-300">Tap the card again to flip back.</p>
            </div>
            <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                <a
                    href="https://sudeep.is-a.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm transition hover:bg-white/20"
                >
                    <Globe className="h-4 w-4 text-sky-300" />
                    <span className="font-mono">sudeep.is-a.dev</span>
                    <ArrowUpRight className="ml-auto h-4 w-4 opacity-60" />
                </a>
                <div className="rounded-xl bg-white/10 px-4 py-3 text-sm">
                    <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                        <Shield className="h-3.5 w-3.5" /> On the dark web ;)
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="truncate font-mono text-xs">{DARK_WEB}</span>
                        <button onClick={copy} aria-label="Copy onion address" className="shrink-0 rounded-md p-1.5 hover:bg-white/10">
                            <Copy className="h-3.5 w-3.5" />
                        </button>
                    </div>
                    {copied && <p className="mt-1 text-xs text-emerald-300">Copied!</p>}
                </div>
            </div>
        </div>
    )
}

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden">
            {/* Interactive dot field: reacts to the pointer */}
            <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]">
                <DotGrid dotSize={3} gap={22} baseColor="#cbd5e1" activeColor="#2563eb" proximity={130} />
            </div>
            <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl" />

            <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-28 md:pt-36 lg:grid-cols-[1.35fr_1fr]">
                {/* Copy */}
                <div>
                    <motion.div {...fadeUp(0)}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-sm backdrop-blur">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <ShinyText text="Available for new projects" color="#047857" shineColor="#6ee7b7" speed={3} />
                        </span>
                    </motion.div>

                    <motion.p {...fadeUp(0.1)} className="mt-6 flex items-center gap-2 text-lg font-medium text-gray-500">
                        Namaste <Image src="/namaste.svg" width={18} height={20} alt="" />, I&apos;m
                    </motion.p>

                    <h1 className="sr-only">Sudeep Bogati, Software Engineer</h1>
                    <div aria-hidden className="mt-1 text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
                        <BlurText text="Sudeep Bogati" animateBy="letters" delay={40} trigger="load" className="justify-start" />
                    </div>

                    <motion.div
                        {...fadeUp(0.5)}
                        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl font-semibold text-gray-700 md:text-3xl"
                    >
                        <span>I build</span>
                        <RotatingText
                            texts={["booking platforms", "client websites", "SaaS dashboards", "AI-powered tools"]}
                            mainClassName="overflow-hidden rounded-lg bg-blue-600 px-3 py-0.5 text-white"
                            splitLevelClassName="overflow-hidden"
                            staggerDuration={0.02}
                            staggerFrom="last"
                            rotationInterval={2600}
                            transition={{ type: "spring", damping: 30, stiffness: 400 }}
                        />
                    </motion.div>

                    <motion.p {...fadeUp(0.65)} className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
                        Software Engineer at{" "}
                        <Link href="https://adex.ltd" target="_blank" className="font-semibold text-gray-900 underline-offset-4 hover:underline">
                            Adex International
                        </Link>
                        . I design and ship complete web applications that are user-friendly, reliable and running in
                        production for businesses in Nepal and New Zealand.
                    </motion.p>

                    <motion.div {...fadeUp(0.8)} className="mt-8 flex flex-wrap items-center gap-4">
                        <Magnet padding={60} magnetStrength={4}>
                            <Link
                                href="/projects"
                                className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:bg-blue-700"
                            >
                                See client work
                                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                            </Link>
                        </Magnet>
                        <Magnet padding={60} magnetStrength={4}>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/80 px-6 py-3 text-sm font-semibold text-gray-900 backdrop-blur transition hover:border-gray-900"
                            >
                                Get in touch
                            </Link>
                        </Magnet>
                        <div className="flex gap-4 text-sm font-medium text-gray-500">
                            <Link href="/about" className="hover:text-gray-900">
                                About me
                            </Link>
                            <Link href="/gallery" className="hover:text-gray-900">
                                Gallery
                            </Link>
                        </div>
                    </motion.div>

                    <motion.dl
                        {...fadeUp(0.95)}
                        className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-gray-200 pt-6"
                    >
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col gap-1">
                                <dt className="order-2 text-xs font-medium uppercase tracking-wide text-gray-500">{s.label}</dt>
                                <dd className="order-1 font-sans text-3xl font-bold tabular-nums text-gray-900 md:text-4xl">
                                    <CountUp to={s.value} duration={1.6} suffix={s.suffix} />
                                </dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>

                {/* Profile */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mx-auto flex w-full max-w-sm flex-col items-center"
                >
                    <TiltedCard
                        imageSrc="/newprofilepicture.jpeg"
                        altText="Sudeep Bogati"
                        captionText="Tap to flip"
                        containerHeight="380px"
                        containerWidth="100%"
                        imageHeight="380px"
                        imageWidth="100%"
                        rotateAmplitude={10}
                        scaleOnHover={1.03}
                        radius={24}
                        glare={0.35}
                        displayOverlayContent
                        overlayContent={
                            <TiltedCardLayer depth={40} className="flex items-end p-4">
                                <div className="w-full rounded-2xl border border-white/40 bg-white/75 px-4 py-3 text-left shadow-lg backdrop-blur-md">
                                    <p className="font-bold text-gray-900">Sudeep Bogati</p>
                                    <p className="text-sm text-gray-600">Software Engineer</p>
                                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                        <MapPin className="h-3 w-3" /> Kathmandu, Nepal
                                    </p>
                                </div>
                            </TiltedCardLayer>
                        }
                        backContent={<ProfileBack />}
                    />
                    <div className="mt-6 text-gray-700">
                        <SocialLinks />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
