import React from 'react'
import { projects } from '../../data/projects'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import SectionHeader from '../ui/SectionHeader'
import { useInView } from '../../hooks/useInView'

export default function Portfolio() {
  const { ref, inView } = useInView()

  return (
    <section
      id="portfolio"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 px-6 bg-white transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="Portfolio" subtitle="My recent work projects — Front-end Engineer @ Boston Digital" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="p-6 h-full flex flex-col gap-3">
                <div className="h-14 flex items-center">
                  <img
                    src={`/logos/${project.logo}`}
                    alt={project.name}
                    className="max-h-12 max-w-full object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                </div>
                <h3 className="font-semibold text-[#2d2d2d] group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                {project.platform && <Badge label={project.platform} />}
                <p className="text-sm text-[#b08070]">{project.role}</p>
                {project.award && (
                  <p className="text-xs text-[#b08070] italic">{project.award}</p>
                )}
                <span className="mt-auto text-xs font-medium text-accent">View the Site →</span>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
