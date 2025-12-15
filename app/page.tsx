"use client"
import "./globals.css"
import { Suspense, useEffect, useRef, useState } from "react"
import Image from "next/image"
import "@/app/theme.css"
import Link from "next/link"
import "aos/dist/aos.css"
import SocialLinks from "@/components/SocialLinks"
import { ArrowRight, Copy, Globe, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { LinkIcon } from "lucide-react"
import TechMarquee from "@/components/TechMarquee"
import Loading from "./Loading"
import GitHubSection from "@/components/githubSection"
// import DevelopmentSteps from "@/components/DevSteps";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [copied, setCopied] = useState(false)
  const darkWebLink = "yehe256alulvglz6brpih7vybd5jebzy3mphnyorist2pqm22lhhakyd.onion"
  const displayedLink = "yehe256alulv...lhhakyd.onion"

  const handleCopy = () => {
    navigator.clipboard.writeText(darkWebLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas to full window size with pixel ratio for crisp lines
    const setupCanvas = () => {
      const pixelRatio = window.devicePixelRatio || 1
      const width = window.innerWidth
      const height = window.innerHeight

      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio
      canvas.style.width = `100%`
      canvas.style.height = `100%`

      ctx.scale(pixelRatio, pixelRatio)

      drawProfessionalNet()
    }

    // Draw a clean, professional net pattern
    const drawProfessionalNet = () => {
      if (!ctx || !canvas) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Professional configuration
      const primaryColor = "#e2e8f0" // Very light slate color
      const secondaryColor = "#f1f5f9" // Even lighter slate for secondary lines
      const density = 16 // Reduced density for cleaner look
      const primaryLineWidth = 0.5
      const secondaryLineWidth = 0.3

      const width = window.innerWidth
      const height = window.innerHeight

      const cellWidth = width / density
      const cellHeight = height / density

      // Create gradient background (subtle)
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, "#ffffff")
      gradient.addColorStop(1, "#fafafa")

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Draw secondary grid lines (thinner, lighter)
      ctx.strokeStyle = secondaryColor
      ctx.lineWidth = secondaryLineWidth

      // Secondary horizontal lines (between main lines)
      for (let i = 0; i <= density * 2; i++) {
        if (i % 2 !== 0) {
          // Only draw secondary lines
          ctx.beginPath()
          ctx.moveTo(0, i * (cellHeight / 2))
          ctx.lineTo(width, i * (cellHeight / 2))
          ctx.stroke()
        }
      }

      // Secondary vertical lines (between main lines)
      for (let i = 0; i <= density * 2; i++) {
        if (i % 2 !== 0) {
          // Only draw secondary lines
          ctx.beginPath()
          ctx.moveTo(i * (cellWidth / 2), 0)
          ctx.lineTo(i * (cellWidth / 2), height)
          ctx.stroke()
        }
      }

      // Draw primary grid lines
      ctx.strokeStyle = primaryColor
      ctx.lineWidth = primaryLineWidth

      // Primary horizontal lines
      for (let i = 0; i <= density; i++) {
        ctx.beginPath()
        ctx.moveTo(0, i * cellHeight)
        ctx.lineTo(width, i * cellHeight)
        ctx.stroke()
      }

      // Primary vertical lines
      for (let i = 0; i <= density; i++) {
        ctx.beginPath()
        ctx.moveTo(i * cellWidth, 0)
        ctx.lineTo(i * cellWidth, height)
        ctx.stroke()
      }

      // Add subtle dots at intersections
      ctx.fillStyle = primaryColor

      for (let i = 0; i <= density; i++) {
        for (let j = 0; j <= density; j++) {
          ctx.beginPath()
          ctx.arc(i * cellWidth, j * cellHeight, 1, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // Initial setup
    setupCanvas()

    // Handle window resize
    window.addEventListener("resize", setupCanvas)

    return () => {
      window.removeEventListener("resize", setupCanvas)
    }
  }, [])

  return (
    <>
      <motion.main
        className="overflow-hidden w-full mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <canvas ref={canvasRef} className="absolute w-full h-full overflow-hidden inset-0 z-0" />

        {/* Content Section */}
        <div className="md:pb-20 relative max-w-6xl z-10 md:mt-32 mt-12 flex flex-col-reverse h-full lg:flex-row mx-auto items-start justify-center w-full">
          {/* Left Content */}
          <motion.div
            className="px-4 md:px-2 mt-4 md:mt-0 w-full md:w-4/5 mx-auto mb-2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div
              className="px-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h1 className="text-lg font-russo-one flex gap-1 font-medium font-handwriting text-green-700">
                Namaste <Image src={"/namaste.svg"} width={18} height={20} alt="namaste" />!
              </h1>
              <div className="text-2xl font-extrabold">
                My name is{" "}
                <span className="bg-gradient-to-r from-green-200 to-blue-300 rounded-md px-2 text-gray-700">
                  Sudeep Bogati
                </span>
              </div>
              <div className="text-gray-600 text-lg flex font-medium">
                originating from the beautiful landscapes of Nepal{" "}
                <Image src={"/nepal_flag.svg"} width={20} height={20} alt="nepal" />
              </div>
            </motion.div>

            {/* Terminal */}
            <motion.div
              className="bg-sky-950/90 text-white px-6 py-6 w-full shadow-lg rounded-lg font-mono mt-6 border border-gray-700 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center mb-4">
                <div className="flex gap-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors"></span>
                  <span className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors"></span>
                  <span className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition-colors"></span>
                </div>
              </div>

              <div className="flex flex-col font-medium text-lg leading-relaxed">
                <span className="text-gray-400">{"// I am a programmer who loves"}</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  <motion.div
                    className="flex items-center gap-2 text-green-800 px-3 py-1 font-bold rounded-lg text-base bg-gradient-to-r from-blue-200 to-green-200"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span>📚</span> learning
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-2 text-blue-800 px-3 py-1 font-bold rounded-lg text-base bg-gradient-to-l from-indigo-200 to-blue-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span>🛠️</span> building
                  </motion.div>
                </div>
                <motion.span className="inline-flex bg-gradient-to-r from-yellow-100 to-red-100 px-3 py-1 text-base rounded-lg mt-3 text-yellow-800 items-center w-fit gap-1 font-semibold border border-yellow-200">
                  🚀 turning ideas into reality.
                </motion.span>
              </div>
            </motion.div>

            <motion.div
              className="px-3 w-full text-justify mx-auto md:w-full mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <div className="text-lg font-semibold text-gray-800">
                As a <span className="text-green-600">Software Engineer</span>,
              </div>
              <div className="text-xl font-semibold font-fraunces text-blue-900">
                I build complete Web Applications to solve business problems
              </div>
              <div className="text-gray-700 text-lg font-medium">
                focusing on making them user-friendly and reliable.
              </div>
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1.6 }}
              >
                <Button className="mt-3 bg-sky-100 border-x border-t text-sky-600 transition-all duration-300 border-b-4 border-sky-500 group">
                  <Link
                    className="flex items-center group-hover:gap-3 transition-all duration-300 gap-1"
                    href={"about"}
                  >
                    More about me <ArrowRight className="w-4" />
                  </Link>
                </Button>
                <Button className="mt-3 text-sky-700 bg-gray-100 transition-all duration-300 border-b-4 border-t border-x border-sky-600 group">
                  <Link
                    className="flex items-center group-hover:gap-3 transition-all duration-300 gap-1"
                    href={"gallery"}
                  >
                    My Gallery <ArrowRight className="w-4" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Transformed into a professional profile card */}
          <motion.div
            className="relative overflow-hidden pb-6 z-0 flex flex-col md:w-3/5 w-full mx-auto items-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >

            <div className="relative w-full">

              {/* Rotating gradient border */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <motion.div
                  className="absolute inset-[-4px] rounded-2xl"
                  style={{
                    background: `conic-gradient(from 0deg, 
                  transparent 0deg 60deg,
                  rgba(56, 189, 248, 0.3) 120deg,
                  rgba(14, 165, 233, 0.8) 180deg,
                  rgba(56, 189, 248, 0.3) 240deg,
                  transparent 300deg 360deg)`,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
              </div>

              {/* iner glow */}
              <div className="absolute inset-[2px] rounded-2xl bg-white/80 backdrop-blur-sm" />

              <div className="relative bg-gradient-to-b md:bg-gradient-to-br from-white via-sky-50 to-slate-50 rounded-2xl p-8 w-full transition-shadow duration-300">
                {/* </CHANGE> */}
                <motion.div
                  className="shadow-lg shadow-blue-500/20 rounded-full border-4 border-sky-700 w-fit mx-auto object-cover bg-black overflow-hidden"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <Image src={"/profile.jpeg"} width={200} height={100} alt="Profile image" />
                </motion.div>

                <motion.div
                  className="flex flex-col w-full items-center mt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <div className="mt-2 font-extrabold font-black-ops-one text-2xl tracking-wide text-gray-800">
                    Sudeep Bogati
                  </div>
                  <div className="text-gray-600 text-center mt-1">
                    <strong className="text-green-600">Software Engineer</strong> at{" "}
                    <Link
                      className="hover:underline hover:text-sky-600 transition-colors"
                      target="_blank"
                      href={"https://adex.ltd"}
                    >
                      Adex International
                    </Link>
                  </div>
                  <div className="flex text-sm gap-1 text-gray-600 mt-2 items-center">
                    <Image src={"/location.svg"} width={16} height={20} alt="Location-svg" />
                    Kathmandu, Nepal 🇳🇵
                  </div>
                </motion.div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-6" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  <SocialLinks />
                </motion.div>

                <motion.div
                  className="mt-6 flex flex-col w-full gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                >
                  <motion.div
                    className="bg-gradient-to-r from-slate-50 to-slate-100 p-2 rounded-xl border border-slate-200/60 hover:border-slate-300/80 transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.3 }}
                  >
                    <div className="text-gray-500 text-xs font-medium mb-2 flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      Find me on Dark Web {`;)`}
                    </div>
                    <div className="flex items-center justify-between  ">
                      <Link
                        href={`http://${darkWebLink}`}
                        className="flex items-center gap-2 text-gray-700 hover:text-sky-600 transition-colors group flex-1 min-w-0"
                      >
                        <LinkIcon className="w-4 h-4 flex-shrink-0 group-hover:text-sky-600 transition-colors" />
                        <span className="group-hover:text-sky-600 transition-colors text-sm font-mono truncate">
                          {displayedLink}
                        </span>
                      </Link>
                      <button
                        onClick={handleCopy}
                        className="p-2 rounded-lg hover:bg-white transition-all duration-200 relative flex-shrink-0"
                        aria-label="Copy dark web link"
                      >
                        <Copy className="w-4 h-4 text-gray-600 hover:text-sky-600 transition-colors" />
                        {copied && (
                          <motion.span
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute top-[-2.5rem] left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap"
                          >
                            Copied!
                          </motion.span>
                        )}
                      </button>
                    </div>
                  </motion.div>

                  <motion.div
                    className="bg-gradient-to-r from-blue-50 to-cyan-50 p-2 rounded-xl border border-blue-200/60 hover:border-blue-300/80 transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.5 }}
                  >
                    <div className="text-gray-500 text-xs font-medium mb-2 flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      Personal Website
                    </div>
                    <Link
                      href="https://sudeep.is-a.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 hover:text-sky-600 transition-colors group"
                    >
                      <Globe className="w-4 h-4 group-hover:text-sky-600 transition-colors flex-shrink-0" />
                      <span className="group-hover:text-sky-600 transition-colors font-mono text-sm">
                        sudeep.is-a.dev
                      </span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.main>
      <TechMarquee />
      <Suspense fallback={<Loading />}>
        <GitHubSection />
      </Suspense>
    </>
  )
}
