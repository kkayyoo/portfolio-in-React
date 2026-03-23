import React from 'react'
import { hobbies } from '../../data/hobbies'
import SectionHeader from '../ui/SectionHeader'
import { useInView } from '../../hooks/useInView'

export default function Hobbies() {
  const { ref, inView } = useInView()

  return (
    <section
      id="hobbies"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 px-6 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="Know More About Me" subtitle="There are more fun things not on my resume." />
        <div className="flex flex-col gap-16">
          {hobbies.map((block, i) => (
            <div
              key={block.title}
              className={`flex flex-col md:flex-row gap-10 items-center ${
                i % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#2d2d2d] mb-2">{block.title}</h3>
                {block.highlights.map((h) => (
                  <p key={h} className="text-sm font-semibold text-accent mb-1">{h}</p>
                ))}
                <p className="text-[#2d2d2d] mt-2 leading-relaxed">{block.description}</p>
              </div>
              <div className="flex-1 flex gap-4 flex-wrap">
                {block.images.map((img) => (
                  <img
                    key={img}
                    src={`/about/${img}`}
                    alt={block.title}
                    className="rounded-xl object-cover w-full max-w-xs max-h-56"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
