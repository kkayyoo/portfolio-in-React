interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-[#2d2d2d] mb-2">{title}</h2>
      <div className="h-0.5 w-10 bg-accent mb-3" />
      {subtitle && <p className="text-[#b08070]">{subtitle}</p>}
    </div>
  )
}
