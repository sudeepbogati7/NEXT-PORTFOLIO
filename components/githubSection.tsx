"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Github, Users, GitFork, Star, BookOpen, ExternalLink } from "lucide-react"
import GitHubCalendar from "./GithubCalender"

interface GitHubProfile {
  login: string
  avatar_url: string
  html_url: string
  public_repos: number
  followers: number
  following: number
  bio: string
  name: string
}

const GitHubSection = () => {
  const [profile, setProfile] = useState<GitHubProfile | null>(null)

  useEffect(() => {
    fetch("https://api.github.com/users/sudeepbogati7")
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error("Failed to fetch GitHub profile", err))
  }, [])

  return (
    <section className="py-6 md:py-10 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute left-0 top-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute right-0 top-20 w-64 h-64 bg-green-50 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 relative z-10">
        <motion.div
          className="mb-6 md:mb-12 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 font-fraunces flex items-center gap-2 sm:gap-3">
              <Github className="w-6 h-6 sm:w-8 sm:h-8 text-gray-800" />
              Open Source Activity
            </h2>
            <p className="text-gray-500 mt-2 text-xs sm:text-sm">My contributions and activity on GitHub.</p>
          </div>
          {profile && (
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-700 bg-sky-50 px-3 sm:px-4 py-2 rounded-lg border border-sky-200 hover:bg-sky-100 transition-colors w-full sm:w-auto justify-center"
            >
              View GitHub Profile <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </motion.div>

        <div className="flex lg:flex-row w-full gap-3  flex-col items-start">
          {/* Left Side: Profile Stats */}
          <motion.div
            className=" bg-white rounded-2xl mx-auto lg:w-1/2 w-full p-4 sm:p-6 shadow-sm border border-gray-100"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {profile ? (
              <>
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <img
                    src={profile.avatar_url || "/newprofilepicture.jpeg"}
                    alt={profile.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-gray-100"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">{profile.name}</h3>
                    <p className="text-gray-500 text-xs sm:text-sm">@{profile.login}</p>
                  </div>
                </div>

                <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                  {profile.bio || "Software Engineer passionate about building great things."}
                </p>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-sky-50 p-2.5 sm:p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 text-[10px] sm:text-xs mb-1 uppercase font-semibold">
                      <BookOpen className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Repos
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-gray-900">{profile.public_repos}</div>
                  </div>
                  <div className="bg-sky-50 p-2.5 sm:p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 text-[10px] sm:text-xs mb-1 uppercase font-semibold">
                      <Users className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Followers
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-gray-900">{profile.followers}</div>
                  </div>
                  {/* Static placeholders for visual balance if API doesn't provide these easily */}
                  <div className="bg-sky-50 p-2.5 sm:p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 text-[10px] sm:text-xs mb-1 uppercase font-semibold">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Total Stars
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-gray-900">120+</div>
                  </div>
                  <div className="bg-sky-50 p-2.5 sm:p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 text-[10px] sm:text-xs mb-1 uppercase font-semibold">
                      <GitFork className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> PRs
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-gray-900">450+</div>
                  </div>
                </div>
              </>
            ) : (
              <div className="animate-pulse space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  </div>
                </div>
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-16 bg-gray-200 rounded"></div>
                  <div className="h-16 bg-gray-200 rounded"></div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Side: Calendar */}
          <motion.div
            className="w-full lg:w-2/3 bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 flex flex-col justify-center h-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-full overflow-x-auto no-scrollbar pb-2 -mx-2 px-2">
              <GitHubCalendar username="sudeepbogati7" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default GitHubSection