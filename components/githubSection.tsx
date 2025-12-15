import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Users, GitFork, Star, BookOpen, ExternalLink } from 'lucide-react';
import GitHubCalendar from './GithubCalender';

interface GitHubProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string;
  name: string;
}

const GitHubSection = () => {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);

  useEffect(() => {
    fetch('https://api.github.com/users/sudeepbogati7')
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error("Failed to fetch GitHub profile", err));
  }, []);

  return (
    <section className="py-10 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute left-0 top-0 w-full h-full opacity-30 pointer-events-none">
            <div className="absolute right-0 top-20 w-64 h-64 bg-green-50 rounded-full blur-3xl"></div>
        </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
            className="mb-12 flex flex-col md:flex-row items-center justify-between gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div>
                <h2 className="text-xl font-extrabold text-gray-900 font-fraunces flex items-center gap-3">
                    <Github className="w-8 h-8 text-gray-800" />
                    Open Source Activity
                </h2>
                <p className="text-gray-500 mt-2 text-sm">
                    My contributions and activity on GitHub.
                </p>
            </div>
            {profile && (
                <a 
                    href={profile.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-sky-700 bg-sky-50 px-4 py-2 rounded-lg border border-sky-200 hover:bg-sky-100 transition-colors"
                >
                    View GitHub Profile <ExternalLink className="w-4 h-4" />
                </a>
            )}
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Profile Stats */}
          <motion.div 
            className="lg:col-span-4 bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {profile ? (
                <>
                    <div className="flex items-center gap-4 mb-6">
                        <img 
                            src={profile.avatar_url} 
                            alt={profile.name} 
                            className="w-16 h-16 rounded-full border-2 border-gray-100"
                        />
                        <div>
                            <h3 className="font-bold text-gray-900 text-lg">{profile.name}</h3>
                            <p className="text-gray-500 text-sm">@{profile.login}</p>
                        </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                        {profile.bio || "Software Engineer passionate about building great things."}
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-sky-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1 uppercase font-semibold">
                                <BookOpen className="w-3 h-3" /> Repos
                            </div>
                            <div className="text-xl font-bold text-gray-900">{profile.public_repos}</div>
                        </div>
                        <div className="bg-sky-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1 uppercase font-semibold">
                                <Users className="w-3 h-3" /> Followers
                            </div>
                            <div className="text-xl font-bold text-gray-900">{profile.followers}</div>
                        </div>
                        {/* Static placeholders for visual balance if API doesn't provide these easily */}
                        <div className="bg-sky-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1 uppercase font-semibold">
                                <Star className="w-3 h-3" /> Total Stars
                            </div>
                            <div className="text-xl font-bold text-gray-900">120+</div>
                        </div>
                        <div className="bg-sky-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1 uppercase font-semibold">
                                <GitFork className="w-3 h-3" /> PRs
                            </div>
                            <div className="text-xl font-bold text-gray-900">450+</div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="animate-pulse space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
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
            className="lg:col-span-8 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center h-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-full overflow-x-auto no-scrollbar pb-2">
                <GitHubCalendar username="sudeepbogati7" />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                <span>Learn how we count contributions</span>
                <div className="flex items-center gap-1">
                    <span>Less</span>
                    <div className="flex gap-1">
                        <span className="w-3 h-3 bg-[#f0fdf4] rounded-sm border border-gray-100"></span>
                        <span className="w-3 h-3 bg-[#bbf7d0] rounded-sm"></span>
                        <span className="w-3 h-3 bg-[#4ade80] rounded-sm"></span>
                        <span className="w-3 h-3 bg-[#16a34a] rounded-sm"></span>
                    </div>
                    <span>More</span>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;