import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  label: string
  title: string
  children: ReactNode
}

export default function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="section__head">
        <span className="section__label">{label}</span>
        <h2 className="section__title">{title}</h2>
      </div>
      {children}
    </section>
  )
}
