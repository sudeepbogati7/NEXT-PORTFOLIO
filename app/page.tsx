"use client"
import "./globals.css"
import "@/app/theme.css"
import "aos/dist/aos.css"
import { Suspense } from "react"
import Hero from "@/components/home/Hero"
import SelectedWork from "@/components/home/SelectedWork"
import TechStack from "@/components/home/TechStack"
import Services from "@/components/home/Services"
import GitHubSection from "@/components/githubSection"
import Loading from "./Loading"

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-gradient-to-b from-white via-white to-gray-50">
      <Hero />
      <TechStack />
      <Services />
      <SelectedWork />
      <Suspense fallback={<Loading />}>
        <GitHubSection />
      </Suspense>
    </main>
  )
}
