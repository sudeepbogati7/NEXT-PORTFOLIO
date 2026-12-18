// All content shown on /skills. Logos live in /public unless a full URL is given;
// `icon` names a react-icons / lucide fallback when there is no logo file.

export interface Tech {
    name: string
    logo?: string
    icon?: "linux" | "ai"
    description?: string
}

export interface TechGroup {
    id: string
    title: string
    blurb: string
    items: Tech[]
}

export const intro = [
    "As a Full Stack Software Engineer, I design, develop and deploy secure, scalable applications. I follow DevSecOps practices so security is part of the whole development process, from writing secure code to automating security checks in CI/CD pipelines.",
    "I work across the entire development lifecycle: user-friendly interfaces, efficient backend systems and databases, server configuration, infrastructure automation and system reliability. The goal is always performance, security and scalability that meet both technical and business needs.",
]

// Detailed groups: each item has a one-line description.
export const coreGroups: TechGroup[] = [
    {
        id: "frontend",
        title: "Frontend",
        blurb: "Client side",
        items: [
            { name: "HTML5", logo: "/html.png", description: "Structures content and builds interactive online experiences." },
            { name: "CSS3", logo: "/css.png", description: "Styles and lays out pages: design, colours and fonts for a better user experience." },
            { name: "React", logo: "/react.png", description: "Builds user interfaces and single-page apps from reusable UI components." },
            { name: "Next.js", logo: "/nextjs.svg", description: "React framework with server-side rendering and static generation for fast, scalable apps." },
            { name: "Tailwind CSS", logo: "/tailwind.svg", description: "Utility-first CSS framework for styling pages quickly with predefined classes." },
        ],
    },
    {
        id: "backend",
        title: "Backend",
        blurb: "Server side",
        items: [
            { name: "Node.js", logo: "/nodejs.png", description: "Runs JavaScript on the server for scalable, high-performance network applications." },
            { name: "Express.js", logo: "/expressjs.png", description: "Node.js framework that simplifies web servers and APIs with middleware." },
            { name: "Django REST Framework", logo: "/django.svg", description: "Python framework for rapid, clean development with auth, ORM and admin built in." },
            { name: "FastAPI", logo: "/fastapi.svg", description: "Modern, high-performance Python API framework with automatic interactive docs." },
            { name: "Flask", logo: "/python.svg", description: "Lightweight Python web framework that starts simple and scales to complex apps." },
        ],
    },
]

// Compact groups: logo tiles only.
export const toolGroups: TechGroup[] = [
    {
        id: "languages",
        title: "Languages",
        blurb: "What I write in",
        items: [
            { name: "JavaScript", logo: "/js.png" },
            { name: "TypeScript", logo: "/ts.png" },
            { name: "Python", logo: "/python.png" },
            { name: "C/C++", logo: "/c.png" },
            { name: "C#", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Logo_C_sharp.svg" },
            { name: "SQL", logo: "/sql.svg" },
        ],
    },
    {
        id: "data",
        title: "Databases & caching",
        blurb: "SQL and NoSQL",
        items: [
            { name: "PostgreSQL", logo: "/postgresql.svg" },
            { name: "MySQL", logo: "/mysql.png" },
            { name: "MongoDB", logo: "/mongodb.svg" },
            { name: "Elasticsearch", logo: "/elastic.svg" },
            { name: "Redis", logo: "/redis.svg" },
        ],
    },
    {
        id: "devops",
        title: "DevOps & cloud",
        blurb: "Ship and run it",
        items: [
            { name: "Git", logo: "/git.png" },
            { name: "GitHub", logo: "/github.png" },
            { name: "Docker", logo: "/docker.png" },
            { name: "AWS", logo: "/aws.svg" },
            { name: "Nginx", logo: "/nginx.svg" },
            { name: "RabbitMQ", logo: "/rabbitmq.svg" },
            { name: "Linux", icon: "linux" },
        ],
    },
    {
        id: "ai",
        title: "AI & data",
        blurb: "Models and analysis",
        items: [
            { name: "LangChain", icon: "ai" },
            { name: "NumPy", logo: "/numpy.svg" },
            { name: "Pandas", logo: "/pandas.svg" },
            { name: "Seaborn", logo: "/seaborn-1.svg" },
        ],
    },
]

export const softSkills = [
    {
        name: "Communication",
        description:
            "Clear verbal and written communication, including explaining complex technical concepts to non-technical stakeholders.",
    },
    {
        name: "Teamwork",
        description:
            "A collaborative mindset from working in cross-functional teams: contributing ideas while respecting other perspectives and shared goals.",
    },
    {
        name: "Problem solving",
        description:
            "An analytical approach to complex problems: breaking large challenges into manageable tasks and implementing effective solutions.",
    },
    {
        name: "Adaptability",
        description:
            "Quick to adapt to new technologies, methods and changing requirements. Comfortable with ambiguity and able to pivot when needed.",
    },
    {
        name: "Time management",
        description:
            "Strong organisation: prioritising tasks, meeting deadlines and handling several projects at once without compromising quality.",
    },
] as const
