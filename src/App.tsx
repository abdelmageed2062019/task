import Accordion from './components/builder/Accordion'
import AccordionStep from './components/builder/AccordionStep'
import PlanCard from './components/builder/PlanCard'
import ProductCard from './components/builder/ProductCard'
import ReviewPanel from './components/review/ReviewPanel'
import { useBundle } from './context/useBundle'
import type { ProductType, StepId } from './types/product'
import livestreamIcon from './assets/icons/livestream.svg'
import planIcon from './assets/icons/plan.svg'
import sensorIcon from './assets/icons/sensor.svg'
import extraIcon from './assets/icons/extra.svg'

const steps: Array<{
  id: StepId
  title: string
  icon?: string
  type?: ProductType
  actionLabel?: string
  nextStep?: StepId
}> = [
    {
      id: 'cameras',
      title: 'Choose your cameras',
      icon: livestreamIcon,
      type: 'cameras',
      actionLabel: 'Next: Choose your plan',
      nextStep: 'plan',
    },
    {
      id: 'plan',
      title: 'Choose your plan',
      icon: planIcon,
      actionLabel: 'Next: Choose your sensors',
      nextStep: 'sensors',
    },
    {
      id: 'sensors',
      title: 'Choose your sensors',
      icon: sensorIcon,
      type: 'sensors',
      actionLabel: 'Next: Add extra protection',
      nextStep: 'accessories',
    },
    {
      id: 'accessories',
      title: 'Add extra protection',
      icon: extraIcon,
      type: 'accessories',
    },
  ]

export default function App() {
  const {
    plans,
    products,
    openSteps,
    selectedPlan,
    reviewSections,
    equipmentSubtotal,
    equipmentTotal,
    monthlyPlanTotal,
    getSelectionCount,
    getQuantity,
    getSelectedVariantId,
    toggleStep,
    setPlan,
    setVariant,
    setQuantity,
    savedAt,
    saveForLater,
  } = useBundle()

  return (
    <main className="min-h-screen bg-white px-0 py-0 text-slate-900 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto max-w-[1468px]">
        <h1 className="px-4 pt-6 text-center text-[31.88px] font-bold leading-tight sm:px-0 sm:pt-0 xl:hidden">Let&rsquo;s get started!</h1>

        <div className="grid gap-6 xl:justify-center xl:grid-cols-[1045px_auto] items-start">
          <div className="min-w-0">
            <Accordion>
              {steps.map((step, index) => {
                const selectedCount = step.type
                  ? getSelectionCount(step.type)
                  : selectedPlan
                    ? 1
                    : 0
                const nextStep = step.nextStep
                const productType = step.type

                return (
                  <AccordionStep
                    key={step.id}
                    stepNumber={index + 1}
                    totalSteps={steps.length}
                    title={step.title}
                    icon={step.icon ? <img src={step.icon} alt="" className="size-6" /> : undefined}
                    selectedCount={selectedCount}
                    isOpen={openSteps.includes(step.id)}
                    onToggle={() => toggleStep(step.id)}
                    actionLabel={step.actionLabel}
                    onAction={nextStep ? () => toggleStep(nextStep) : undefined}
                  >
                    {productType ? (
                      <div className="grid gap-4 md:grid-cols-2 md:[&>:last-child:nth-child(odd)]:col-span-full md:[&>:last-child:nth-child(odd)]:mx-auto md:[&>:last-child:nth-child(odd)]:max-w-[calc(50%-0.5rem)] md:[&>:last-child:nth-child(odd)]:w-full">
                        {products[productType].map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            productType={productType}
                            quantity={getQuantity(productType, product.id)}
                            selectedVariantId={getSelectedVariantId(
                              productType,
                              product.id,
                            )}
                            onVariantChange={(variantId) =>
                              setVariant(productType, product, variantId)
                            }
                            onQuantityChange={(quantity) =>
                              setQuantity(productType, product, quantity)
                            }
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="grid gap-4 md:grid-cols-2">
                        {plans.map((plan) => (
                          <PlanCard
                            key={plan.id}
                            plan={plan}
                            selected={selectedPlan?.id === plan.id}
                            onSelect={() => setPlan(plan.id)}
                          />
                        ))}
                      </div>
                    )}
                  </AccordionStep>
                )
              })}
            </Accordion>
          </div>

          <ReviewPanel
            reviewSections={reviewSections}
            selectedPlan={selectedPlan}
            equipmentSubtotal={equipmentSubtotal}
            equipmentTotal={equipmentTotal}
            monthlyPlanTotal={monthlyPlanTotal}
            savedAt={savedAt}
            onSaveForLater={saveForLater}
            onQuantityChange={(type, productId, quantity) => {
              const product = products[type].find((item) => item.id === productId)

              if (!product) {
                return
              }

              setQuantity(type, product, quantity)
            }}
          />
        </div>
      </div>
    </main>
  )
}
