import Stepper from '../ui/Stepper'
import type { ReviewItem } from '../../types/bundle'
import { resolveAssetPath } from '../../utils/assets'
import { formatCurrency } from '../../utils/pricing'

interface ReviewLineItemProps {
  item: ReviewItem
  onQuantityChange: (quantity: number) => void
}

export default function ReviewLineItem({
  item,
  onQuantityChange,
}: ReviewLineItemProps) {
  return (
    <div className="flex min-h-10 items-center gap-3 rounded-2xl bg-transparent">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white p-1.5">
        <img
          src={resolveAssetPath(item.variant?.image ?? item.product.image)}
          alt={item.variant ? `${item.product.name} ${item.variant.name}` : item.product.name}
          className="max-h-full w-full object-contain"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {item.product.name}
        </p>
      </div>

      <Stepper value={item.quantity} onChange={onQuantityChange} />
      <div className="ml-auto text-right shrink-0">
        {item.product.discount > 0 && (
          <p className="text-xs text-gray-400 line-through">
            {formatCurrency(item.product.price * item.quantity)}
          </p>
        )}
        <p className="text-sm font-semibold text-indigo-700 whitespace-nowrap">
          {formatCurrency(item.lineTotal)}
        </p>
      </div>
    </div>
  )
}
