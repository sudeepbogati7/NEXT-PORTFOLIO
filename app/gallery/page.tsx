"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { X, Camera, Users, GraduationCap, Plane, Heart, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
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
    id: "college",
    name: "College Days",
    icon: <GraduationCap className="w-5 h-5" />,
    photos: [
      {
        id: "c1",
        src: "/gallery/college/ascol.png",
        alt: "ASCOL Campus",
        caption: "My college journey at ASCOL",
      },
       {
        id: "c1",
        src: "/gallery/college/sunrise.png",
        alt: "ASCOL Campus",
        caption: "Morning from Lainchaur",
      },
      {
        id: "c2",
        src: "/gallery/college/footshall-time.png",
        alt: "Football Time",
        caption: "Sports and recreation during college",
      },
     
           {
        id: "c4",
        src: "/gallery/college/welcome-program.png",
        alt: "Welcome Program",
        caption: "College welcome ceremony",
      },
        {
        id: "c1",
        src: "/gallery/college/basketball.png",
        alt: "Basketball Time",
        caption: "Sports and recreation during college",
      },
      {
        id: "c3",
        src: "/gallery/college/gnome-asia.png",
        alt: "GNOME Asia",
        caption: "Tech conference participation",
      },
 
    ],
  },
  {
    id: "family",
    name: "Family Moments",
    icon: <Heart className="w-5 h-5" />,
    photos: [
      {
        id: "f2",
        src: "/gallery/family/dad-mom.png",
        alt: "Parents",
        caption: "With my loving parents",
      },
      {
        id: "f3",
        src: "/gallery/family/dada.png",
        alt: "Father",
        caption: "Special moments with dad",
      },
      {
        id: "f4",
        src: "/gallery/family/dads.png",
        alt: "Father",
        caption: "More precious moments with dad",
      },
      {
        id: "f5",
        src: "/gallery/family/dashain-2023.png",
        alt: "Dashain 2023",
        caption: "Festival celebrations 2023",
      },
      {
        id: "f6",
        src: "/gallery/family/mom.png",
        alt: "Mother",
        caption: "Precious time with mom",
      },
      {
        id: "f7",
        src: "/gallery/family/sis-grandmother.png",
        alt: "Sister & Grandmother",
        caption: "Family generations together",
      },
      {
        id: "f8",
        src: "/gallery/family/wed.png",
        alt: "Wedding",
        caption: "Family wedding celebration",
      },
      {
        id: "f9",
        src: "/gallery/family/weddings.png",
        alt: "Wedding Ceremony",
        caption: "Beautiful wedding moments",
      },
    ],
  },
  {
    id: "friends",
    name: "Friends & Fun",
    icon: <Users className="w-5 h-5" />,
    photos: [
      {
        id: "fr1",
        src: "/gallery/friends-and-fun/dhaapdam-hike.png",
        alt: "Dhaapdam Hike",
        caption: "Adventure with friends at Dhaapdam",
      },
      {
        id: "fr2",
        src: "/gallery/friends-and-fun/exam-center.png",
        alt: "Exam Center",
        caption: "Study sessions with friends",
      },
      {
        id: "fr3",
        src: "/gallery/friends-and-fun/greentick.png",
        alt: "Green Tick",
        caption: "Just a lunch break",
      },
      {
        id: "fr4",
        src: "/gallery/friends-and-fun/gtn.png",
        alt: "Good Times",
        caption: "Moments with office friends",
      },
      {
        id: "fr5",
        src: "/gallery/friends-and-fun/hiking.png",
        alt: "Hiking",
        caption: "Hiking adventures with friends",
      },
      {
        id: "fr6",
        src: "/gallery/friends-and-fun/janakpur.png",
        alt: "Janakpur",
        caption: "Trip to Janakpur",
      },
      {
        id: "fr7",
        src: "/gallery/friends-and-fun/okhreni-hike.png",
        alt: "Okhreni Hike",
        caption: "Exploring Okhreni with friends",
      },
      {
        id: "fr8",
        src: "/gallery/friends-and-fun/phulchowki-hike.png",
        alt: "Phulchowki Hike",
        caption: "Phulchowki hiking expedition",
      },
    ],
  },
  {
    id: "high-school",
    name: "High School Memories",
    icon: <GraduationCap className="w-5 h-5" />,
    photos: [
      {
        id: "hs1",
        src: "/gallery/high-school/end-of-hs.png",
        alt: "End of High School",
        caption: "High school graduation",
      },
      {
        id: "hs2",
        src: "/gallery/high-school/end.png",
        alt: "School End",
        caption: "Final days of school",
      },
      {
        id: "hs3",
        src: "/gallery/high-school/high-school-friends.png",
        alt: "High School Friends",
        caption: "Memorable times with classmates",
      },
      {
        id: "hs4",
        src: "/gallery/high-school/high-school.png",
        alt: "High School",
        caption: "School days memories",
      },
      {
        id: "hs5",
        src: "/gallery/high-school/hs-friends.png",
        alt: "HS Friends",
        caption: "Best friends from school",
      },
      {
        id: "hs6",
        src: "/gallery/high-school/kabilas-resort.png",
        alt: "Kabilas Resort",
        caption: "School trip to Kabilas Resort",
      },
      {
        id: "hs7",
        src: "/gallery/high-school/sauraha-chitwan.png",
        alt: "Sauraha Chitwan",
        caption: "Educational trip to Chitwan",
      },
      {
        id: "hs8",
        src: "/gallery/high-school/sungavians.png",
        alt: "Sungavians",
        caption: "School group activities",
      },
    ],
  },
  {
    id: "travel",
    name: "Travel Adventures",
    icon: <Plane className="w-5 h-5" />,
    photos: [
      {
        id: "t2",
        src: "/gallery/travel-and-adventures/chisapani2.png",
        alt: "Chisapani 2",
        caption: "Another view of Chisapani",
      },
      {
        id: "t3",
        src: "/gallery/travel-and-adventures/dhapdam-hike2.png",
        alt: "Dhapdam Hike",
        caption: "Hiking trails in Dhapdam",
      },
      {
        id: "t4",
        src: "/gallery/travel-and-adventures/jamacho-hike.png",
        alt: "Jamacho Hike",
        caption: "Adventure at Jamacho hill",
      },
      {
        id: "t5",
        src: "/gallery/travel-and-adventures/janakpur2.png",
        alt: "Janakpur 2",
        caption: "Exploring Ram Janaki Mandir, Janakpur",
      },
      {
        id: "t6",
        src: "/gallery/travel-and-adventures/kakani.png",
        alt: "Kakani",
        caption: "Scenic beauty of Kakani",
      },
      {
        id: "t7",
        src: "/gallery/travel-and-adventures/nagarkot.png",
        alt: "Nagarkot",
        caption: "Evening at Nagarkot",
      },
      {
        id: "t8",
        src: "/gallery/travel-and-adventures/sundarijal.png",
        alt: "Sundarijal",
        caption: "Okhreni Chaur",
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
  "Cherish every moment",
]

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
  const aspectRatios = [
    "aspect-square",
    "aspect-[4/5]",
    "aspect-[3/4]",
    "aspect-[5/4]",
    "aspect-[4/3]",
    "aspect-[3/2]",
    "aspect-[2/3]",
  ]

  const frameVariants = ["default", "minimal", "geometric", "gradient"] as const

  return (
    <Card
      className="cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] group overflow-hidden bg-white/80 backdrop-blur-sm border-sky-200/50"
      onClick={() => onOpen(photo)}
    >
      <SVGFrame variant={frameVariants[index % 4]}>
        <div className="relative overflow-hidden rounded-lg">
          <div className={`${aspectRatios[index % 7]} relative`}>
            {isLoading && (
              <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-emerald-100 animate-pulse blur-sm" />
            )}
            <Image
              src={photo.src || "/placeholder.svg"}
              alt={photo.alt}
              className={`w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-110 ${
                isLoading ? "blur-md opacity-50" : "blur-0 opacity-100"
              }`}
              onLoad={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
              loading="lazy"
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

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-2 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-2xl shadow-lg">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              Personal Gallery
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A visual journey through life&apos;s adventures, friendships, and memorable moments
          </p>
        </div>

        <div className="space-y-20">
          {photoCategories.map((category, categoryIndex) => (
            <div key={category.id} className="space-y-8">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-xl shadow-lg text-white">
                    {category.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-600">{category.name}</h2>
                </div>
                <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full mx-auto"></div>
              </div>

              <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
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
                className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-2xl shadow-2xl"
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
