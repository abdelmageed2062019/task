import Button from '../ui/Button'
import Link from '../ui/Link'
import { formatCurrency } from '../../utils/pricing'

interface ReviewFooterProps {
  equipmentSubtotal: number
  equipmentSavings: number
  equipmentTotal: number
  monthlyPlanTotal: number
  savedAt: number | null
  onSaveForLater: () => void
}

export default function ReviewFooter({
  equipmentSubtotal,
  equipmentSavings,
  equipmentTotal,
  monthlyPlanTotal,
  savedAt,
  onSaveForLater,
}: ReviewFooterProps) {
  return (
    <footer className="space-y-4 rounded-3xl bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-700">
          24
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Fast Shipping</p>
          <p className="text-xs text-slate-500">
            Free returns and a 30-day satisfaction guarantee.
          </p>
        </div>
      </div>

      <div className="space-y-2 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Equipment subtotal</span>
          <span>{formatCurrency(equipmentSubtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Your savings</span>
          <span className="font-semibold text-indigo-700">
            -{formatCurrency(equipmentSavings)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Cam plan</span>
          <span>{formatCurrency(monthlyPlanTotal)}/mo</span>
        </div>
      </div>

      <div className="rounded-2xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
        Congrats! You&apos;re saving {formatCurrency(equipmentSavings)} on your
        security bundle.
      </div>

      <div className="flex items-end justify-between border-t border-slate-200 pt-4">
        <div>
          <p className="text-sm text-slate-500">Bundle total</p>
          <p className="text-3xl font-bold text-indigo-700">
            {formatCurrency(equipmentTotal)}
          </p>
        </div>
        <p className="text-xs text-slate-400">plus monthly plan</p>
      </div>

      <Button fullWidth>Checkout</Button>

      <div className="text-center">
        <Link onClick={onSaveForLater}>Save my system for later</Link>
        {savedAt ? (
          <p className="mt-2 text-xs text-slate-400">
            Saved locally at {new Date(savedAt).toLocaleTimeString()}
          </p>
        ) : null}
      </div>
    </footer>
  )
}
