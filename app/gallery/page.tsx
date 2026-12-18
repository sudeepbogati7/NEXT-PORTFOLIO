"use client"

import { useCallback, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Expand } from "lucide-react"
import { PageHeader } from "@/components/site/PageHeader"
import Lightbox from "@/components/gallery/Lightbox"
import { albums, photos, type AlbumId, type Photo } from "./photos"

const albumName = Object.fromEntries(albums.map((a) => [a.id, a.name])) as Record<AlbumId, string>

function Tile({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: (el: HTMLButtonElement) => void }) {
    const [loaded, setLoaded] = useState(false)

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
            className="mb-4 break-inside-avoid"
        >
            <button
                onClick={(e) => onOpen(e.currentTarget)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-gray-100 text-left ring-1 ring-gray-200/70 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                // reserve the photo's real shape so nothing jumps while it loads
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            >
                {!loaded && <span className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-100 to-gray-200" />}
                <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    onLoad={() => setLoaded(true)}
                    className={`object-cover transition duration-700 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="block text-sm font-medium text-white">{photo.caption}</span>
                    <span className="block text-[11px] uppercase tracking-wider text-white/70">{albumName[photo.album]}</span>
                </span>
                <span className="pointer-events-none absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/85 text-gray-800 opacity-0 shadow transition duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                </span>
            </button>
        </motion.div>
    )
}

export default function Gallery() {
    const [filter, setFilter] = useState<"all" | AlbumId>("all")
    const [active, setActive] = useState<number | null>(null)
    const opener = useRef<HTMLButtonElement | null>(null)

    const visible = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.album === filter)), [filter])
    const lightboxPhotos = useMemo(() => visible.map((p) => ({ ...p, albumName: albumName[p.album] })), [visible])

    const close = useCallback(() => {
        setActive(null)
        opener.current?.focus()
    }, [])

    const pills: { id: "all" | AlbumId; label: string; count: number }[] = [
        { id: "all", label: "All", count: photos.length },
        ...albums.map((a) => ({ id: a.id, label: a.name, count: photos.filter((p) => p.album === a.id).length })),
    ]

    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-white to-gray-50">
            <main className="mx-auto max-w-6xl px-4 py-24">
                <PageHeader
                    eyebrow="Gallery"
                    title="Life outside the editor"
                    description="College days, family, friends, school trips and the hills around Kathmandu. Tap any photo to see it full size."
                />

                <div className="sticky top-20 z-20 -mx-4 mb-8 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:static md:mx-0 md:px-0">
                    <div
                        role="tablist"
                        aria-label="Filter by album"
                        className="mx-auto flex w-max gap-1 rounded-full border border-gray-200 bg-white/90 p-1 shadow-sm backdrop-blur"
                    >
                        {pills.map((p) => (
                            <button
                                key={p.id}
                                role="tab"
                                aria-selected={filter === p.id}
                                onClick={() => setFilter(p.id)}
                                className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${
                                    filter === p.id ? "text-white" : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                {filter === p.id && (
                                    <motion.span
                                        layoutId="album-pill"
                                        className="absolute inset-0 rounded-full bg-gray-900"
                                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                    />
                                )}
                                <span className="relative">
                                    {p.label}
                                    <span className={`ml-1.5 text-xs ${filter === p.id ? "text-white/60" : "text-gray-400"}`}>{p.count}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
                    <AnimatePresence>
                        {visible.map((photo, i) => (
                            <Tile
                                key={photo.id}
                                photo={photo}
                                index={i}
                                onOpen={(el) => {
                                    opener.current = el
                                    setActive(i)
                                }}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </main>

            <Lightbox photos={lightboxPhotos} index={active} onClose={close} onChange={setActive} />
        </div>
    )
}
