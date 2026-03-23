interface IconLinkProps {
  icon: string        // Font Awesome class, e.g. "far fa-envelope"
  label: string
  href?: string       // optional — omit for email display
}

export default function IconLink({ icon, label, href }: IconLinkProps) {
  const inner = (
    <>
      <span className="text-3xl text-accent mb-3 block">
        <i className={icon} />
      </span>
      <p className="text-sm font-medium text-[#2d2d2d]">{label}</p>
    </>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center hover:opacity-75 transition-opacity">
        {inner}
      </a>
    )
  }

  return <div className="flex flex-col items-center text-center">{inner}</div>
}
