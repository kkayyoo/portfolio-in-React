interface BadgeProps {
  label: string
}

export default function Badge({ label }: BadgeProps) {
  return (
    <span className="inline-block bg-[#fce8e2] text-[#c0614a] text-xs font-medium px-2 py-0.5 rounded">
      {label}
    </span>
  )
}
