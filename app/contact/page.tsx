"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { useForm, ValidationError } from "@formspree/react"
import { ArrowRight, ArrowUpRight, Check, Clock, Copy, Github, Instagram, Linkedin, Loader2, Mail, Twitter } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { PageHeader } from "@/components/site/PageHeader"
import SpotlightCard from "@/components/reactbits/SpotlightCard"

const EMAIL = "hello@sudipbogati.com.np"

const socials = [
    { href: "https://github.com/sudeepbogati7", label: "GitHub", handle: "/sudeepbogati7", Icon: Github },
    { href: "https://linkedin.com/in/sudeep-bogati", label: "LinkedIn", handle: "/in/sudeep-bogati", Icon: Linkedin },
    { href: "https://twitter.com/soodeep77", label: "Twitter", handle: "/soodeep77", Icon: Twitter },
    { href: "https://www.instagram.com/the.sudeep_/", label: "Instagram", handle: "/the.sudeep_", Icon: Instagram },
]

const emotions = ["😍", "✋", "🎁"]
const categories = ["general", "help"]

type TimeInfo = { nepalTime: string; status: { message: string; emoji: string } }

// Current time in Nepal and what I'm probably doing.
const getCurrentNepalTimeInfo = (): TimeInfo => {
    const now = new Date()
    const options: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "numeric", hour12: true }
    const nepalTime = now.toLocaleTimeString("en-US", { ...options, timeZone: "Asia/Kathmandu" })
    const nepalHours = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kathmandu" })).getHours()

    let status = { message: "I'm likely working right now.", emoji: "💻" }
    if (nepalHours >= 22 || nepalHours < 7) status = { message: "I'm likely sleeping right now.", emoji: "😴" }
    else if (nepalHours >= 7 && nepalHours < 9) status = { message: "I'm having breakfast or getting ready.", emoji: "🍳" }
    else if (nepalHours >= 12 && nepalHours < 14) status = { message: "I might be on a lunch break.", emoji: "🍜" }
    else if (nepalHours >= 18 && nepalHours < 22) status = { message: "I'm winding down for the day.", emoji: "🌙" }

    return { nepalTime, status }
}

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
})

const inputClass =
    "mt-1.5 block w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"

function chipClass(active: boolean) {
    return `inline-flex items-center justify-center rounded-full border text-sm font-medium transition focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 ${
        active
            ? "border-gray-900 bg-gray-900 text-white"
            : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
    }`
}

export default function ContactPage() {
    const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null)
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
    const [state, handleSubmit] = useForm("mkgjobok")
    const { toast } = useToast()
    const formRef = useRef<HTMLFormElement>(null)
    const [copied, setCopied] = useState(false)

    // The clock is only computed after mount: the page is prerendered at build time,
    // so rendering it on the server would bake in the build-time clock and break hydration.
    const [timeInfo, setTimeInfo] = useState<TimeInfo | null>(null)
    useEffect(() => {
        setTimeInfo(getCurrentNepalTimeInfo())
        const interval = setInterval(() => setTimeInfo(getCurrentNepalTimeInfo()), 60000)
        return () => clearInterval(interval)
    }, [])

    const copyEmail = () => {
        navigator.clipboard.writeText(EMAIL)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const resetForm = () => {
        setSelectedEmotion(null)
        setSelectedCategory(null)
        if (formRef.current) {
            formRef.current.reset()
        }
    }

    // Handle form submission with toast notifications
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            await handleSubmit(e)
            if (!state.errors) {
                toast({
                    title: "Message sent!",
                    description: "Thank you for your message. I'll get back to you soon.",
                    variant: "default",
                })
                resetForm()
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "There was a problem sending your message. Please try again.",
                variant: "destructive",
            })
        }
    }

    useEffect(() => {
        if (state.errors) {
            toast({
                title: "Form Error",
                description: "Please check the form for errors and try again.",
                variant: "destructive",
            })
        }
    }, [state.errors, toast])

    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
            <div className="mx-auto max-w-6xl px-5 py-24">
                <PageHeader
                    eyebrow="Contact"
                    title="Let's build something together"
                    description="Have a project, a role or just a question? Send me a message and I'll get back to you as soon as possible."
                />

                <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
                    {/* Ways to reach me */}
                    <div className="space-y-5">
                        <motion.div {...reveal(0.1)}>
                            <SpotlightCard theme="light" spotlightColor="rgba(37, 99, 235, 0.2)" className="!p-6">
                                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                                    <Mail className="h-3.5 w-3.5" /> Email me directly
                                </p>
                                <div className="mt-3 flex items-center justify-between gap-3">
                                    <a
                                        href={`mailto:${EMAIL}`}
                                        className="truncate text-lg font-semibold text-gray-900 underline-offset-4 hover:text-blue-700 hover:underline"
                                    >
                                        {EMAIL}
                                    </a>
                                    <button
                                        type="button"
                                        onClick={copyEmail}
                                        aria-label="Copy email address"
                                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gray-200 text-gray-500 transition hover:border-gray-900 hover:text-gray-900"
                                    >
                                        {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                                    </button>
                                </div>
                                <p className="mt-1 h-4 text-xs text-emerald-600" aria-live="polite">
                                    {copied ? "Copied to clipboard" : ""}
                                </p>
                            </SpotlightCard>
                        </motion.div>

                        <motion.div {...reveal(0.18)} className="rounded-2xl border border-gray-200 bg-white p-6">
                            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                                <Clock className="h-3.5 w-3.5" /> Right now in Kathmandu
                            </p>
                            {timeInfo ? (
                                <div className="mt-3">
                                    <p className="font-sans text-3xl font-bold tabular-nums text-gray-900">{timeInfo.nepalTime}</p>
                                    <p className="mt-1 text-gray-600">
                                        {timeInfo.status.message} {timeInfo.status.emoji}
                                    </p>
                                </div>
                            ) : (
                                <div className="mt-3 space-y-2" aria-hidden>
                                    <div className="h-9 w-32 animate-pulse rounded-lg bg-gray-100" />
                                    <div className="h-5 w-56 animate-pulse rounded bg-gray-100" />
                                </div>
                            )}
                        </motion.div>

                        <motion.div {...reveal(0.26)} className="rounded-2xl border border-gray-200 bg-white p-2">
                            <p className="px-4 pb-1 pt-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                                Elsewhere
                            </p>
                            <ul>
                                {socials.map(({ href, label, handle, Icon }) => (
                                    <li key={href}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-gray-50"
                                        >
                                            <span className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-gray-700 transition group-hover:bg-gray-900 group-hover:text-white">
                                                <Icon className="h-4 w-4" />
                                            </span>
                                            <span className="flex-1">
                                                <span className="block text-sm font-semibold text-gray-900">{label}</span>
                                                <span className="block text-xs text-gray-500">{handle}</span>
                                            </span>
                                            <ArrowUpRight className="h-4 w-4 text-gray-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gray-900" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Form */}
                    <motion.div
                        {...reveal(0.15)}
                        className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/60 md:p-8"
                    >
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Send a message</h2>
                        <p className="mt-1 text-sm text-gray-500">Fields marked * are required.</p>

                        <form ref={formRef} onSubmit={onSubmit} className="mt-6 space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Your email address *
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    placeholder="you@company.com"
                                    className={inputClass}
                                    required
                                />
                                <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-sm text-red-600" />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                                    Your message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    placeholder="Tell me about your project, timeline and budget, or just say hi."
                                    className={`${inputClass} min-h-[160px] resize-y`}
                                    required
                                />
                                <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-sm text-red-600" />
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <fieldset>
                                    <legend className="mb-2 block text-sm font-medium text-gray-700">Emotion</legend>
                                    <div className="flex gap-2">
                                        {emotions.map((emoji) => (
                                            <button
                                                key={emoji}
                                                type="button"
                                                aria-pressed={selectedEmotion === emoji}
                                                onClick={() => setSelectedEmotion(emoji)}
                                                className={`${chipClass(selectedEmotion === emoji)} h-11 w-11 text-lg`}
                                            >
                                                {emoji}
                                            </button>
                                        ))}
                                    </div>
                                    <input type="hidden" name="emotion" value={selectedEmotion || ""} />
                                </fieldset>

                                <fieldset>
                                    <legend className="mb-2 block text-sm font-medium text-gray-700">Category</legend>
                                    <div className="flex gap-2">
                                        {categories.map((category) => (
                                            <button
                                                key={category}
                                                type="button"
                                                aria-pressed={selectedCategory === category}
                                                onClick={() => setSelectedCategory(category)}
                                                className={`${chipClass(selectedCategory === category)} h-11 px-5 capitalize`}
                                            >
                                                {category}
                                            </button>
                                        ))}
                                    </div>
                                    <input type="hidden" name="category" value={selectedCategory || ""} />
                                </fieldset>
                            </div>

                            <button
                                type="submit"
                                disabled={state.submitting}
                                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {state.submitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                                    </>
                                ) : (
                                    <>
                                        Send message
                                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>

                            <p className="text-center text-sm text-gray-500">
                                Prefer email?{" "}
                                <a href={`mailto:${EMAIL}`} className="font-medium text-blue-700 hover:underline">
                                    {EMAIL}
                                </a>
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </main>
    )
}
