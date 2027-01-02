interface SectionHeadingProps {
  index: string
  title: string
  lead: string
}

export function SectionHeading({ index, title, lead }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <div>
        <h2 className="section-title">{title}</h2>
        <p className="section-lead">{lead}</p>
      </div>
    </div>
  )
}
