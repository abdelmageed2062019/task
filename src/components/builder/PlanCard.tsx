import Button from '../ui/Button'
import Badge from '../ui/Badge'
import type { Plan } from '../../types/plan'
import { formatCurrency } from '../../utils/pricing'

interface PlanCardProps {
  plan: Plan
  selected: boolean
  onSelect: () => void
}

export default function PlanCard({
  plan,
  selected,
  onSelect,
}: PlanCardProps) {
  return (
    <article
      className={`rounded-3xl border bg-white p-5 shadow-sm ${
        selected
          ? 'border-indigo-400 ring-2 ring-indigo-200'
          : 'border-slate-200'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {plan.name}
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {plan.description}
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-slate-500">From</p>
          {plan.wasPrice && (
            <p className="text-sm text-red-500 line-through">
              {formatCurrency(plan.wasPrice)}
            </p>
          )}
          <p className="text-2xl font-bold text-slate-900">
            {formatCurrency(plan.monthlyPrice)}
          </p>
          <p className="text-xs text-slate-400">/mo</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {plan.features.map((feature) => (
          <Badge key={feature} tone="slate">
            {feature}
          </Badge>
        ))}
      </div>

      <div className="mt-5">
        <Button
          variant={selected ? 'primary' : 'secondary'}
          onClick={onSelect}
          fullWidth
        >
          {selected ? 'Selected Plan' : 'Choose Plan'}
        </Button>
      </div>
    </article>
  )
}
