"use client"

import { useCallback, useEffect, useRef } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export interface LightboxPhoto {
    id: string
    src: string
    alt: string
    caption: string
    albumName?: string
}

/**
 * Full-screen photo viewer. Arrow keys / buttons / swipe navigate, Esc or the
 * backdrop closes. Focus moves to the close button on open and is trapped in
 * the dialog; the caller restores focus to the tile that opened it.
 */
export default function Lightbox({
    photos,
    index,
    onClose,
    onChange,
}: {
    photos: LightboxPhoto[]
    index: number | null
    onClose: () => void
    onChange: (index: number) => void
}) {
    const open = index !== null
    const closeRef = useRef<HTMLButtonElement>(null)
    const dialogRef = useRef<HTMLDivElement>(null)

    const go = useCallback(
        (delta: number) => {
            if (index === null || photos.length === 0) return
            onChange((index + delta + photos.length) % photos.length)
        },
        [index, photos.length, onChange]
    )

    useEffect(() => {
        if (!open) return
        closeRef.current?.focus()
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
            else if (e.key === "ArrowRight") go(1)
            else if (e.key === "ArrowLeft") go(-1)
            else if (e.key === "Tab" && dialogRef.current) {
                const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button")
                const first = focusable[0]
                const last = focusable[focusable.length - 1]
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault()
                    last.focus()
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault()
                    first.focus()
                }
            }
        }
        window.addEventListener("keydown", onKey)
        return () => {
            window.removeEventListener("keydown", onKey)
            document.body.style.overflow = prevOverflow
        }
    }, [open, go, onClose])

    const photo = index !== null ? photos[index] : null

    return (
        <AnimatePresence>
            {photo && (
                <motion.div
                    ref={dialogRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label={photo.caption}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[100] flex flex-col bg-gray-950/95 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <div className="flex items-center justify-between px-4 py-4 text-sm text-gray-300 md:px-8">
                        <span className="tabular-nums">
                            {index! + 1} / {photos.length}
                        </span>
                        <button
                            ref={closeRef}
                            onClick={onClose}
                            aria-label="Close"
                            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="relative flex flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => go(-1)}
                            aria-label="Previous photo"
                            className="absolute left-2 z-10 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:left-6 md:grid"
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </button>

                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={photo.id}
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.2 }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.4}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x < -80) go(1)
                                    else if (info.offset.x > 80) go(-1)
                                }}
                                className="relative h-[72vh] w-full max-w-5xl cursor-grab active:cursor-grabbing"
                            >
                                <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    sizes="(min-width: 1024px) 1024px, 100vw"
                                    className="pointer-events-none select-none object-contain"
                                    priority
                                />
                            </motion.div>
                        </AnimatePresence>

                        <button
                            onClick={() => go(1)}
                            aria-label="Next photo"
                            className="absolute right-2 z-10 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:right-6 md:grid"
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="px-4 pb-8 pt-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <p className="text-base font-medium text-white">{photo.caption}</p>
                        {photo.albumName && <p className="mt-1 text-xs uppercase tracking-widest text-gray-400">{photo.albumName}</p>}
                        <p className="mt-3 text-xs text-gray-500 md:hidden">Swipe to browse</p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
