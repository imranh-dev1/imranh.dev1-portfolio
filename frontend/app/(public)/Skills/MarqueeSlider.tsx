"use client"

import Marquee from "react-fast-marquee"
import SkillsCategoriesCards from "./SkillsCategoriesCards"
import type { Skill } from "@/lib/api/skills"

const MarqueeSlider = ({ skills }: { skills?: Skill[] }) => {
  if (!skills?.length) return null

  return (
    <div className="overflow-hidden py-4">
      <Marquee speed={40} gradient={false} pauseOnHover pauseOnClick>
        <SkillsCategoriesCards skills={skills} />
      </Marquee>
    </div>
  )
}

export default MarqueeSlider
