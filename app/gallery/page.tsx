"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { X, Camera, Users, GraduationCap, Coffee, Mountain, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface PhotoCategory {
  id: string
  name: string
  icon: React.ReactNode
  photos: {
    id: string
    src: string
    alt: string
    caption: string
  }[]
}

const photoCategories: PhotoCategory[] = [
  {
    id: "travel",
    name: "Travel Adventures",
    icon: <Mountain className="w-5 h-5" />,
    photos: [
      {
        id: "t1",
        src: "/mountain-hiking-adventure.png",
        alt: "Mountain hiking",
        caption: "Conquering peaks and finding peace",
      },
      {
        id: "t2",
        src: "/beach-sunset-tropical-vacation.png",
        alt: "Beach sunset",
        caption: "Chasing sunsets across the globe",
      },
      {
        id: "t3",
        src: "/city-skyline-urban-exploration.png",
        alt: "City exploration",
        caption: "Urban adventures and city lights",
      },
      {
        id: "t4",
        src: "/forest-camping-nature-photography.png",
        alt: "Forest camping",
        caption: "Finding solitude in nature",
      },
      {
        id: "t5",
        src: "/mountain-hiking-adventure.png",
        alt: "Another mountain adventure",
        caption: "Every mountain has its own story",
      },
      {
        id: "t6",
        src: "/beach-sunset-tropical-vacation.png",
        alt: "Another beach sunset",
        caption: "Golden hour magic",
      },
    ],
  },
  {
    id: "friends",
    name: "Friends & Fun",
    icon: <Users className="w-5 h-5" />,
    photos: [
      {
        id: "f1",
        src: "/friends-laughing-together-group-photo.png",
        alt: "Friends laughing",
        caption: "Laughter is the best medicine",
      },
      {
        id: "f2",
        src: "/birthday-party-celebration-with-friends.png",
        alt: "Birthday celebration",
        caption: "Celebrating life's special moments",
      },
      {
        id: "f3",
        src: "/friends-playing-games-board-game-night.png",
        alt: "Game night",
        caption: "Competitive spirits and good times",
      },
      {
        id: "f4",
        src: "/friends-at-concert-music-festival.png",
        alt: "Concert with friends",
        caption: "Music brings us together",
      },
      {
        id: "f5",
        src: "/friends-laughing-together-group-photo.png",
        alt: "Weekend hangout",
        caption: "Making memories with the squad",
      },
      {
        id: "f6",
        src: "/birthday-party-celebration-with-friends.png",
        alt: "Another celebration",
        caption: "Life's too short not to celebrate",
      },
    ],
  },
  {
    id: "college",
    name: "College Days",
    icon: <GraduationCap className="w-5 h-5" />,
    photos: [
      {
        id: "c1",
        src: "/graduation-ceremony-cap-and-gown.png",
        alt: "Graduation day",
        caption: "The culmination of years of hard work",
      },
      {
        id: "c2",
        src: "/computer-science-lab-coding-session.png",
        alt: "Coding in lab",
        caption: "Late nights debugging code",
      },
      {
        id: "c3",
        src: "/college-campus-library-study-group.png",
        alt: "Study group",
        caption: "Learning together, growing together",
      },
      {
        id: "c4",
        src: "/college-hackathon-team-programming.png",
        alt: "Hackathon team",
        caption: "Innovation through collaboration",
      },
      {
        id: "c5",
        src: "/computer-science-lab-coding-session.png",
        alt: "Another coding session",
        caption: "Building the future, one line at a time",
      },
      {
        id: "c6",
        src: "/college-campus-library-study-group.png",
        alt: "Library study time",
        caption: "Knowledge is power",
      },
    ],
  },
  {
    id: "lifestyle",
    name: "Daily Life",
    icon: <Coffee className="w-5 h-5" />,
    photos: [
      { id: "l1", src: "/morning-coffee-workspace-setup.png", alt: "Morning coffee", caption: "Fuel for productivity" },
      {
        id: "l2",
        src: "/home-office-coding-setup-multiple-monitors.png",
        alt: "Home office",
        caption: "Where the magic happens",
      },
      {
        id: "l3",
        src: "/weekend-cooking-homemade-meal.png",
        alt: "Weekend cooking",
        caption: "Experimenting in the kitchen",
      },
      {
        id: "l4",
        src: "/reading-book-cozy-corner.png",
        alt: "Reading corner",
        caption: "Expanding horizons through books",
      },
      {
        id: "l5",
        src: "/morning-coffee-workspace-setup.png",
        alt: "Another productive morning",
        caption: "Starting the day right",
      },
      {
        id: "l6",
        src: "/home-office-coding-setup-multiple-monitors.png",
        alt: "Late night coding",
        caption: "When inspiration strikes",
      },
    ],
  },
]

const inspirationalQuotes = [
  "Life is a collection of moments",
  "Every picture tells a story",
  "Memories are timeless treasures",
  "Adventure awaits around every corner",
  "Friends make the journey worthwhile",
  "Learning never stops",
  "Code, create, inspire",
]

const sideContent = {
  left: [
    {
      title: "Photography Philosophy",
      content:
        "Every photograph is a story waiting to be told. Through my lens, I capture not just moments, but emotions, dreams, and the essence of human connection.",
    },
    {
      title: "Technical Journey",
      content:
        "From debugging code to capturing memories, my engineering mindset helps me see the world in unique perspectives - finding patterns in chaos and beauty in simplicity.",
    },
    {
      title: "Adventure Mindset",
      content:
        "Life is an algorithm of experiences. Each photo represents a successful execution of curiosity, courage, and the willingness to explore beyond comfort zones.",
    },
  ],
  right: [
    {
      title: "Memory Architecture",
      content:
        "Like well-structured code, memories need proper organization. This gallery serves as my personal database of experiences, indexed by emotion and tagged with joy.",
    },
    {
      title: "Visual Storytelling",
      content:
        "Every image here represents a commit to my life's repository - moments of growth, friendship, learning, and the continuous integration of new experiences.",
    },
    {
      title: "Life Documentation",
      content:
        "As a software engineer, I understand the importance of documentation. These photos are my life's documentation - proof of adventures lived and connections made.",
    },
  ],
}

function SVGFrame({
  children,
  variant = "default",
}: { children: React.ReactNode; variant?: "default" | "minimal" | "geometric" | "gradient" }) {
  const frameStyles = {
    default: "stroke-sky-400 fill-none stroke-2",
    minimal: "stroke-emerald-400 fill-none stroke-1",
    geometric: "stroke-green-500 fill-sky-50/30 stroke-2",
    gradient: "stroke-sky-500 fill-emerald-50/20 stroke-1",
  }

  return (
    <div className="relative">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect x="1" y="1" width="98" height="98" rx="8" className={frameStyles[variant]} />
        {variant === "geometric" && (
          <>
            <polygon points="10,10 20,5 30,10 25,20 15,20" className="fill-sky-400/30" />
            <polygon points="70,80 80,75 90,80 85,90 75,90" className="fill-emerald-400/30" />
          </>
        )}
        {variant === "gradient" && (
          <defs>
            <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(14 165 233)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(34 197 94)" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        )}
      </svg>
      <div className="relative z-10 p-2">{children}</div>
    </div>
  )
}

function PhotoCard({ photo, index, onOpen, isLoading, setIsLoading }: any) {
  const aspectRatios = ["aspect-square", "aspect-[4/5]", "aspect-[3/4]", "aspect-[5/4]", "aspect-[4/3]"]

  const frameVariants = ["default", "minimal", "geometric", "gradient"] as const

  return (
    <Card
      className="cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] group overflow-hidden bg-white/80 backdrop-blur-sm border-sky-200/50"
      onClick={() => onOpen(photo)}
    >
      <SVGFrame variant={frameVariants[index % 4]}>
        <div className="relative overflow-hidden rounded-lg">
          <div className={`${aspectRatios[index % 5]} relative`}>
            {isLoading && (
              <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-emerald-100 animate-pulse blur-sm" />
            )}
            <img
              src={photo.src || "/placeholder.svg"}
              alt={photo.alt}
              className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                isLoading ? "blur-md opacity-50" : "blur-0 opacity-100"
              }`}
              onLoad={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-sm font-medium text-balance">{photo.caption}</p>
            </div>
          </div>
        </div>
      </SVGFrame>
    </Card>
  )
}

export default function PersonalGallery() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenPhoto, setFullscreenPhoto] = useState<any>(null)
  const [currentQuote, setCurrentQuote] = useState(0)
  const [loadingStates, setLoadingStates] = useState<{ [key: string]: boolean }>({})

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % inspirationalQuotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const initialLoadingStates: { [key: string]: boolean } = {}
    photoCategories.forEach((category) => {
      category.photos.forEach((photo) => {
        initialLoadingStates[photo.id] = true
      })
    })
    setLoadingStates(initialLoadingStates)
  }, [])

  const setPhotoLoading = (photoId: string, loading: boolean) => {
    setLoadingStates((prev) => ({ ...prev, [photoId]: loading }))
  }

  const openFullscreen = (photo: any) => {
    setFullscreenPhoto(photo)
    setIsFullscreen(true)
  }

  const closeFullscreen = () => {
    setIsFullscreen(false)
    setFullscreenPhoto(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 relative overflow-hidden">
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-10 hidden xl:block max-w-xs">
        <div className="space-y-6">
          {sideContent.left.map((item, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-sky-200/50 shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full"></div>
                <h3 className="font-semibold text-sm text-gray-800">{item.title}</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-10 hidden xl:block max-w-xs">
        <div className="space-y-6">
          {sideContent.right.map((item, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-emerald-200/50 shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${(index + 3) * 0.2}s` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-sky-400 rounded-full"></div>
                <h3 className="font-semibold text-sm text-gray-800">{item.title}</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-10">
        <div className="bg-white/80 backdrop-blur-md rounded-full px-6 py-2 border border-sky-200/50 shadow-lg">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-500" />
            <p className="text-sm font-medium text-gray-700 fade-in" key={currentQuote}>
              {inspirationalQuotes[currentQuote]}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 xl:px-12">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-2 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-2xl shadow-lg">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold font-black-ops-one bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              Personal Gallery
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A visual journey through life's adventures, friendships, and memorable moments
          </p>
        </div>

        <div className="space-y-20">
          {photoCategories.map((category, categoryIndex) => (
            <div key={category.id} className="space-y-8">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-xl shadow-lg">
                    {category.icon}
                  </div>
                  <h2 className="text-3xl font-black-ops-one font-bold text-gray-600">{category.name}</h2>
                </div>
                <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full mx-auto"></div>
              </div>

              <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                {category.photos.map((photo, index) => (
                  <div key={photo.id} className="break-inside-avoid mb-4">
                    <PhotoCard
                      photo={photo}
                      index={index + categoryIndex * 10}
                      onOpen={openFullscreen}
                      isLoading={loadingStates[photo.id]}
                      setIsLoading={(loading: boolean) => setPhotoLoading(photo.id, loading)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {isFullscreen && fullscreenPhoto && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Button
            variant="outline"
            size="icon"
            className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
            onClick={closeFullscreen}
          >
            <X className="w-6 h-6" />
          </Button>

          <div className="max-w-5xl max-h-full flex flex-col items-center">
            <div className="relative">
              <img
                src={fullscreenPhoto.src || "/placeholder.svg"}
                alt={fullscreenPhoto.alt}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />
            </div>
            <div className="mt-6 text-center max-w-2xl">
              <p className="text-white text-lg font-medium mb-2">{fullscreenPhoto.caption}</p>
              <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full mx-auto"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
