"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { PageHeader } from "@/components/site/PageHeader"
import CountUp from "@/components/reactbits/CountUp"
import Magnet from "@/components/reactbits/Magnet"
import { GraduationCap, Briefcase, Heart, MapPin, ArrowRight } from "lucide-react"
import './about.css'
import { SvgComponent1 } from "@/components/SvgFrame"
import Index from "./components/introScrollHeadings"
import WorkExperience from "./components/work-experience"
import WorkTimeline from "./components/work-timeline-component"
import VolunteeringPortfolio from "./components/volunteering"
const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
}
const TimelineItem = ({
    year,
    title,
    organization,
    description,
    details,
}: {
    year: string
    title: string
    organization: string
    description: string
    details?: string[]
}) => (
    <motion.div
        className="relative pl-8 pb-8 border-l border-gray-200 last:border-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={{ duration: 0.5 }}
    >
        <div className="absolute left-0 transform -translate-x-1/2 w-4 h-4 rounded-full bg-sky-700"></div>
        <div className="text-sm text-gray-600">{year}</div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="text-gray-600">{organization}</div>
        <p className="mt-2 text-gray-700">{description}</p>
        {details && (
            <ul className="mt-4 list-disc list-inside space-y-1">
                {details.map((detail, index) => (
                    <li key={index} className="text-sm text-gray-600">
                        {detail}
                    </li>
                ))}
            </ul>
        )}
    </motion.div>
)
const stats = [
    { value: 1, suffix: "+", label: "Years of experience" },
    { value: 10, suffix: "+", label: "Projects completed" },
]

const jumpLinks = [
    { href: "#work-experience", label: "Experience", icon: Briefcase },
    { href: "#education", label: "Education", icon: GraduationCap },
    { href: "#volunteering", label: "Volunteering", icon: Heart },
]

export default function AboutPage() {
    return (
        <div className=" mx-auto w-full py-12">
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
            <motion.div
                className=" mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Hero (redesigned); everything below it is the original page */}
                <div className="relative mx-auto max-w-6xl overflow-x-clip px-5 pb-12 pt-16 md:pt-20">
                {/* Intro */}
                    <section className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
                        <div>
                            <PageHeader
                                align="left"
                                eyebrow="About me"
                                title="Sudeep Bogati"
                                description={
                                    <>
                                        <p className="font-semibold text-blue-700">Full Stack Software Engineer</p>
                                        <p className="mt-3">
                                            I&apos;m a Full Stack Software Engineer passionate about solving business problems through
                                            innovative and effective software solutions. I currently work at{" "}
                                            <Link
                                                href="https://adex.ltd"
                                                target="_blank"
                                                className="font-semibold text-gray-900 underline-offset-4 hover:underline"
                                            >
                                                Adex International
                                            </Link>
                                            , building SaaS products and implementing DevSecOps principles.
                                        </p>
                                    </>
                                }
                            >
                                {jumpLinks.map(({ href, label, icon: Icon }, i) =>
                                    i === 0 ? (
                                        <Magnet key={href} padding={50} magnetStrength={4}>
                                            <a
                                                href={href}
                                                className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:bg-blue-700"
                                            >
                                                <Icon className="h-4 w-4" /> {label}
                                                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                                            </a>
                                        </Magnet>
                                    ) : (
                                        <a
                                            key={href}
                                            href={href}
                                            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-gray-900 backdrop-blur transition hover:border-gray-900"
                                        >
                                            <Icon className="h-4 w-4" /> {label}
                                        </a>
                                    )
                                )}
                            </PageHeader>
    
                            <motion.dl
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="-mt-6 grid max-w-sm grid-cols-2 gap-6 border-t border-gray-200 pt-6"
                            >
                                {stats.map((s) => (
                                    <div key={s.label} className="flex flex-col gap-1">
                                        <dt className="order-2 text-xs font-medium uppercase tracking-wide text-gray-500">{s.label}</dt>
                                        <dd className="order-1 font-sans text-3xl font-bold tabular-nums text-gray-900 md:text-4xl">
                                            <CountUp to={s.value} duration={1.4} suffix={s.suffix} />
                                        </dd>
                                    </div>
                                ))}
                            </motion.dl>
                        </div>
    
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="relative mx-auto w-full max-w-sm"
                        >
                            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-gradient-to-br from-blue-200/60 to-emerald-100/60" />
                            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white bg-gray-100 shadow-xl">
                                <Image src="/profile.jpeg" alt="Sudeep Bogati" fill sizes="384px" className="object-cover" priority />
                            </div>
                            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-gray-200 bg-white/90 px-4 py-2 text-sm shadow-lg backdrop-blur">
                                <span className="flex items-center gap-1.5 font-medium text-gray-700">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                    </span>
                                    Available for gigs
                                </span>
                                <span className="h-4 w-px bg-gray-200" />
                                <span className="flex items-center gap-1 text-gray-500">
                                    <MapPin className="h-3.5 w-3.5" /> Nepal
                                </span>
                            </div>
                        </motion.div>
                    </section>
                </div>
                <div className="flex justify-center mt-8">
                    <motion.div
                        initial={{ y: 0, opacity: 1 }}
                        animate={{ y: [0, 10, 0], opacity: [1, 0.7, 1] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                        className="flex flex-col items-center"
                    >
                        <span className="block w-1.5 h-8 bg-sky-700 rounded-full mb-1" />
                        <svg width="24" height="24" fill="none" className="animate-bounce">
                            <path d="M12 16V4M12 16l-5-5M12 16l5-5" stroke="#0369a1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-xs text-gray-500 mt-1">Scroll</span>
                    </motion.div>
                </div>
                <Index />
                <WorkTimeline/>
                {/* Volunteering Section */}
                {/* <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                    <div className="bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <Heart className="w-6 h-6 text-sky-700" />
                                <h2 className="text-2xl font-bold text-gray-900">Volunteering Experience</h2>
                            </div>
                            <div className="space-y-6">
                                <TimelineItem
                                    year="2023 - Present"
                                    title="Executive"
                                    organization="Open-Source ASCOL Circle (OSAC)"
                                    description="OSAC is a group of learners based primarily on Computer Science and Information Technologies students from Amrit Science College, Tribhuvan University, Nepal."
                                />
                                <TimelineItem
                                    year="Sept 2023 - Feb 2024"
                                    title="Judges and Expert Coordinator"
                                    organization="Hult Prize, ASCOL"
                                    description="Coordinated for the world's largest student social entrepreneurship competition, partnering with the United Nations to solve pressing social issues through sustainable social enterprises."
                                />
                            </div>
                        </div>
                    </div>
                </motion.section> */}
                <VolunteeringPortfolio />
            </motion.div>
        </div>
    )
}

