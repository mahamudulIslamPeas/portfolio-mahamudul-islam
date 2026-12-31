interface Props {
  skill: string
}

export default function SkillBadge({ skill }: Props) {
  return (
    <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors">
      {skill}
    </span>
  )
}
