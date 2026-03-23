import React from 'react'
import { experience } from '../../data/experience'
import SectionHeader from '../ui/SectionHeader'
import { useInView } from '../../hooks/useInView'

export default function Experience() {
  const { ref, inView } = useInView()

  return (
    <section
      id="experience"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 px-6 bg-white transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader title="Experience" />
        {experience.length === 0 ? (
          <p className="text-[#b08070] italic">Coming soon.</p>
        ) : (
          <ol className="relative border-l border-[#f0e8e0]">
            {experience.map((entry, i) => (
              <li key={i} className="mb-10 ml-6">
                <span className="absolute -left-2 w-4 h-4 rounded-full bg-accent border-2 border-white" />
                <p className="text-xs text-[#b08070] mb-1">{entry.period}</p>
                <h3 className="text-lg font-semibold text-[#2d2d2d]">{entry.role}</h3>
                <p className="text-sm text-accent font-medium mb-1">{entry.company}</p>
                <p className="text-sm text-[#2d2d2d]">{entry.description}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
