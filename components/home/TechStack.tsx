"use client"

import {
    SiAmazonaws,
    SiDjango,
    SiDocker,
    SiFastapi,
    SiGraphql,
    SiLinux,
    SiMongodb,
    SiNextdotjs,
    SiPostgresql,
    SiPython,
    SiRabbitmq,
    SiReact,
    SiRedis,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si"
import LogoLoop, { type LogoItem } from "@/components/reactbits/LogoLoop"

const logos: LogoItem[] = [
    { node: <SiReact />, title: "React", hoverColor: "#61DAFB" },
    { node: <SiNextdotjs />, title: "Next.js", hoverColor: "#000000" },
    { node: <SiTypescript />, title: "TypeScript", hoverColor: "#3178C6" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", hoverColor: "#06B6D4" },
    { node: <SiPython />, title: "Python", hoverColor: "#3776AB" },
    { node: <SiDjango />, title: "Django", hoverColor: "#092E20" },
    { node: <SiFastapi />, title: "FastAPI", hoverColor: "#009688" },
    { node: <SiPostgresql />, title: "PostgreSQL", hoverColor: "#4169E1" },
    { node: <SiRedis />, title: "Redis", hoverColor: "#DC382D" },
    { node: <SiMongodb />, title: "MongoDB", hoverColor: "#47A248" },
    { node: <SiGraphql />, title: "GraphQL", hoverColor: "#E10098" },
    { node: <SiRabbitmq />, title: "RabbitMQ", hoverColor: "#FF6600" },
    { node: <SiDocker />, title: "Docker", hoverColor: "#2496ED" },
    { node: <SiAmazonaws />, title: "AWS", hoverColor: "#FF9900" },
    { node: <SiLinux />, title: "Linux", hoverColor: "#FCC624" },
]

export default function TechStack() {
    return (
        <section className="border-y border-gray-100 bg-white py-14">
            <p className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-gray-400">
                The stack behind my builds
            </p>
            <div className="text-gray-400">
                <LogoLoop
                    logos={logos}
                    speed={60}
                    logoHeight={36}
                    gap={56}
                    pauseOnHover
                    scaleOnHover
                    fadeOut
                    fadeOutColor="#ffffff"
                    labels="hover"
                    ariaLabel="Technologies I work with"
                />
            </div>
        </section>
    )
}
