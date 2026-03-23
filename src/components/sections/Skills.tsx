import React from 'react'
import { skills } from '../../data/skills'
import SectionHeader from '../ui/SectionHeader'
import { useInView } from '../../hooks/useInView'

export default function Skills() {
  const { ref, inView } = useInView()

  return (
    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 px-6 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          title="Technical Skills"
          subtitle="I have a huge passion to get involved with up-to-date web tech and practical development tools."
        />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-6 justify-items-center">
          {skills.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center gap-2">
              <i className={`${skill.icon} text-4xl`} />
              <span className="text-xs text-[#b08070] font-medium text-center">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
