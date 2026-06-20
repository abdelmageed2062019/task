import ReviewLineItem from './ReviewLineItem'
import ReviewSection from './ReviewSection'
import type { ReviewSectionData } from '../../types/bundle'
import type { Plan } from '../../types/plan'
import planLogoSvg from '../../assets/icons/plan-logo.svg'
import carbonSvg from '../../assets/icons/carbon.svg'
import satisfactionPng from '../../assets/images/Satisfaction.png'
import { formatCurrency } from '../../utils/pricing'

interface ReviewPanelProps {
  reviewSections: ReviewSectionData[]
  selectedPlan: Plan | null
  equipmentSubtotal: number
  equipmentTotal: number
  monthlyPlanTotal: number
  savedAt: number | null
  onQuantityChange: (
    type: ReviewSectionData['id'],
    productId: string,
    quantity: number,
  ) => void
  onSaveForLater: () => void
}

export default function ReviewPanel({
  reviewSections,
  selectedPlan,
  equipmentSubtotal,
  equipmentTotal,
  monthlyPlanTotal,
  savedAt,
  onQuantityChange,
  onSaveForLater,
}: ReviewPanelProps) {
  return (
    <aside className="space-y-5 rounded-none bg-[#edf4ff] p-5 xl:rounded-[10px]">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
          Review
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Your security system
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </header>

      <div className="space-y-5">
        {reviewSections.map((section) => (
          <ReviewSection key={section.id} title={section.title}>
            {section.items.map((item) => (
              <ReviewLineItem
                key={item.product.id}
                item={item}
                onQuantityChange={(quantity) =>
                  onQuantityChange(section.id, item.product.id, quantity)
                }
              />
            ))}
          </ReviewSection>
        ))}

        {selectedPlan ? (
          <ReviewSection title="Plan">
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-transparent">
              <div className="flex items-center gap-1">
                <img src={planLogoSvg} alt="" className="size-6 shrink-0" />
                <p className="text-base font-bold">
                  <span className="text-slate-900">Cam</span>{' '}
                  <span className="text-brand">Unlimited</span>
                </p>
              </div>
              <div className="text-right">
                {selectedPlan.wasPrice && (
                  <p className="text-xs text-gray-400 line-through">
                    {formatCurrency(selectedPlan.wasPrice)}/mo
                  </p>
                )}
                <p className="text-sm font-semibold text-brand">
                  {formatCurrency(selectedPlan.monthlyPrice)}/mo
                </p>
              </div>
            </div>
          </ReviewSection>
        ) : null}

        <section className="space-y-3">
          <div className="border-t border-[#CED6DE] pt-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              Shipping
            </h3>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-start gap-1">
              <img src={carbonSvg} alt="" className="size-6" />
              <p className="text-sm font-semibold text-slate-900">Fast Shipping</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 line-through">$5.99</p>
              <p className="text-sm font-semibold text-brand">FREE</p>
            </div>
          </div>
        </section>
      </div>

      <div className="flex items-center gap-4 rounded-2xl">
        <img src={satisfactionPng} alt="" className="h-[78px] w-[78px] shrink-0 object-contain" />
        <div className="flex-1">
          <div className="flex flex-col items-end">
            <span className="inline-block rounded-sm bg-brand px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">as low as {formatCurrency(monthlyPlanTotal)}/mo</span>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-xs text-gray-400 line-through">{formatCurrency(equipmentSubtotal)}</p>
              <p className="text-2xl font-bold text-brand">{formatCurrency(equipmentTotal)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs text-[#0AA288] text-center m-0">
          Congrats! You&apos;re saving {formatCurrency(equipmentSubtotal - equipmentTotal)} on your security bundle!
        </p>
        <button
          type="button"
          className="w-full rounded-sm bg-brand px-4 py-3 text-[17px] font-bold text-white transition"
        >
          Checkout
        </button>
        <button
          type="button"
          onClick={onSaveForLater}
          className="w-full text-center text-xs text-gray-400 underline cursor-pointer"
          style={{ fontFamily: 'Gilroy-RegularItalic, sans-serif' }}
        >
          {savedAt
            ? `Saved ${new Date(savedAt).toLocaleDateString()} at ${new Date(savedAt).toLocaleTimeString()}`
            : 'Save my system for later'}
        </button>
      </div>
    </aside>
  )
}
