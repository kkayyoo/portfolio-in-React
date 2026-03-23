import React from 'react'
import SectionHeader from '../ui/SectionHeader'
import { useInView } from '../../hooks/useInView'

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 px-6 max-w-5xl mx-auto transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <SectionHeader title="Nice to meet you!" subtitle="A little about me" />
      <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
        <p className="text-[#2d2d2d] leading-relaxed text-lg">
          I am a passionate and detail-oriented Front-end Engineer who believes our lives deserve a better combination of modern technologies and human-centered creations.
        </p>
        {/* Photo: add your photo to src/assets/images/profile.jpg to show this column */}
      </div>
    </section>
  )
}
