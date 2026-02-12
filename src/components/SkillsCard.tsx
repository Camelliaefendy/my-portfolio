
type SkillCardProps = {
  name: string
  icon: string
}

export default function SkillCard({ name, icon }: SkillCardProps) {
  return (
    <div
      className="
        aspect-square flex flex-col items-center justify-center
        bg-white rounded-3xl shadow-md
        bg-white-100
        hover:border-[var(--maroon)]
        transition
      "
    >
      <img src={icon} alt={name} className="w-12 h-12 mb-3" />
      <p className="text-[var(--maroon)]/70 leading-relaxed">{name}</p>
    </div>
  )
}
