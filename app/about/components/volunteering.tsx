import { Heart, Users, Award, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"

interface TimelineItemProps {
  year: string
  title: string
  organization: string
  description: string
  isActive?: boolean
}
import Image from "next/image"

function TimelineItem({ year, title, organization, description, isActive }: TimelineItemProps) {
  return (
    <div className="relative flex items-start gap-6 pb-8">
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div
          className={`w-4 h-4 rounded-full border-4 ${isActive ? "bg-sky-500 border-sky-200" : "bg-sky-400 border-sky-100"
            } shadow-sm`}
        />
        <div className="w-0.5 h-full bg-sky-200 mt-2" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-4 h-4 text-sky-600" />
          <span className="text-sm font-medium text-sky-700 bg-sky-50 px-2 py-1 rounded-full">{year}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-lg font-semibold text-sky-700 mb-3">{organization}</p>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

function VolunteeringGallery() {
  return (
    <div className="grid grid-flow-row md:grid-cols-2 gap-4 mt-8">
      {/* Image 1 - Community Service */}
      <Card className="relative overflow-hidden transform transition-all bg-white shadow-lg border-2 border-sky-100 hover:shadow-xl duration-300">
        <div className="aspect-[4/3] bg-gradient-to-br from-sky-50 to-blue-50 hover:p-0 transition-all duration-300  p-2">
          <Image
            src="/community/owasp1.png"
            alt="OWASP EVENT 2025"
            width={200}
            height={200}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      </Card>

      {/* Image 2 - Tech Education */}


      {/* Image 3 - Open Source Collaboration */}
      <Card className="relative overflow-hidden transform transition-all bg-white shadow-lg border-2 border-sky-100 hover:shadow-xl duration-300">
        <div className="aspect-[4/3] bg-gradient-to-br from-sky-50 to-blue-50 hover:p-0 transition-all duration-300  p-2">
          <Image
            width={200}
            height={200}
            src="/community/gdg.png"
            alt="Open source collaboration"
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      </Card>

      {/* Image 4 - Social Entrepreneurship */}
      <Card className="relative overflow-hidden transform transition-all bg-white shadow-lg border-2 border-sky-100 hover:shadow-xl duration-300">
        <div className="aspect-[3/4] bg-gradient-to-br from-sky-50 to-blue-50 hover:p-0 transition-all duration-300  p-2">
          <Image
          width={200}
            height={200}
            src="/community/owasp2.png"
            alt="Social entrepreneurship judging"
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      </Card>
      <Card className="relative overflow-hidden transform transition-all bg-white shadow-lg border-2 border-sky-100 hover:shadow-xl duration-300">
        <div className="aspect-[3/4] bg-gradient-to-br from-sky-50 to-blue-50 hover:p-0 transition-all duration-300  p-2">
          <Image
          width={200}
            height={200}
            src="/community/gnome.png"
            alt="Gnome Asia Summit 2023"
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      </Card>
    </div>
  )
}

export default function VolunteeringPortfolio() {
  return (
    <div id="volunteering" className="mt-12 ">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className=" mb-12">
          <div className="flex items-center  gap-3 mb-4">
            <div className="p-3 bg-sky-100 rounded-full">
              <Heart className="w-8 h-8 text-sky-600" />
            </div>
            <h1 className="text-4xl font-black-ops-one tracking-wide font-bold text-sky-500">Volunteering Experience</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl ">
            Contributing to communities through technology, education, and social impact initiatives
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Timeline Section */}
          <Card className=" bg-transparent border-0 p-8">


            <div className="space-y-0">
              <TimelineItem
                year="2023 - Present"
                title="Executive"
                organization="Open-Source ASCOL Circle (OSAC)"
                description="Leading a community of Computer Science and IT students from Amrit Science College, Tribhuvan University, Nepal. Fostering open-source culture and collaborative learning among emerging developers."
                isActive={true}
              />
              <TimelineItem
                year="Sept 2023 - Feb 2024"
                title="Judges and Expert Coordinator"
                organization="Hult Prize, ASCOL"
                description="Coordinated the world's largest student social entrepreneurship competition, partnering with the United Nations to solve pressing social issues through sustainable social enterprises."
              />
            </div>
          </Card>

          {/* Gallery Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-sky-600" />
              <h2 className="text-2xl font-bold text-gray-900"> Glimpse & Photos </h2>
              <svg width="60" height="18" viewBox="0 0 60 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-2">
                <path
                  d="M0,9 Q5,1 10,9 Q15,17 20,9 Q25,1 30,9 Q35,17 40,9 Q45,1 50,9 Q55,17 60,9"
                  stroke="#38bdf8"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <VolunteeringGallery />


          </div>
        </div>
      </div>
    </div>
  )
}
