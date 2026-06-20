import type { ReactNode } from 'react'

interface ReviewSectionProps {
  title: string
  children: ReactNode
}

export default function ReviewSection({
  title,
  children,
}: ReviewSectionProps) {
  return (
    <section className="space-y-3">
      <div className="border-t border-[#CED6DE] pt-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
          {title}
        </h3>
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  )
}
