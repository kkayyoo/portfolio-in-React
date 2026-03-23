import React from 'react'
import SectionHeader from '../ui/SectionHeader'
import IconLink from '../ui/IconLink'
import { useInView } from '../../hooks/useInView'

const CONTACT_ITEMS = [
  { icon: 'far fa-envelope', label: 'kayqiu87@gmail.com' },
  { icon: 'fab fa-github-alt', label: 'Check Out My Code', href: 'https://github.com/kkayyoo' },
  { icon: 'fab fa-codepen', label: 'My Fun Stuff', href: 'http://codepen.io/KayYo' },
  { icon: 'fab fa-linkedin-in', label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/yaqiqiu' },
]

export default function Contact() {
  const { ref, inView } = useInView()

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 px-6 bg-white transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="Contact Me" subtitle="Want to talk? Send me an email." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {CONTACT_ITEMS.map((item) => (
            <IconLink key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
