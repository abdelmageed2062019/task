import type { ReactNode } from 'react'
import Button from '../ui/Button'
import carrotIcon from '../../assets/icons/carrot.svg'

interface AccordionStepProps {
  stepNumber: number
  totalSteps: number
  title: string
  icon?: ReactNode
  selectedCount: number
  isOpen: boolean
  onToggle: () => void
  children?: ReactNode
  actionLabel?: string
  onAction?: () => void
}

export default function AccordionStep({
  stepNumber,
  totalSteps,
  title,
  icon,
  selectedCount,
  isOpen,
  onToggle,
  children,
  actionLabel,
  onAction,
}: AccordionStepProps) {
  return (
    <section className={`${isOpen ? 'overflow-hidden rounded-lg border border-slate-200' : ''} bg-white`}>

      <div className={`w-full border-b border-[#1f1f1f49] px-5 py-2.5 transition-colors ${isOpen ? 'bg-[#edf4ff]' : 'bg-white'} ${!isOpen && stepNumber > 1 ? 'border-t border-[#1f1f1f49]' : ''}`}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
          Step {stepNumber} of {totalSteps}
        </p>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${isOpen ? 'bg-[#edf4ff]' : 'bg-white'
          }`}
      >
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900">{icon}{title}</h2>

        <div className="flex items-center gap-3 shrink-0">
          {selectedCount > 0 && (
            <span className="text-sm font-semibold text-indigo-600">
              {selectedCount} selected
            </span>
          )}
          <img
            src={carrotIcon}
            alt=""
            className={`size-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          />
        </div>
      </button>

      {/* 3. Dropdown Content Panel */}
      {isOpen && (
        <div className=" bg-[#edf4ff] px-5 py-5">
          {children}
          {actionLabel && onAction && (
            <div className="mt-6 flex justify-center">
              <Button variant="secondary" onClick={onAction}>
                {actionLabel}
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}