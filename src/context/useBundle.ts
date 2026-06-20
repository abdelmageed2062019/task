import { createContext, useContext } from 'react'
import type { ReviewSectionData } from '../types/bundle'
import type { Plan } from '../types/plan'
import type {
  Product,
  ProductCollection,
  ProductType,
  StepId,
} from '../types/product'

export interface BundleContextValue {
  plans: Plan[]
  products: ProductCollection
  openSteps: StepId[]
  selectedPlan: Plan | null
  reviewSections: ReviewSectionData[]
  equipmentSubtotal: number
  equipmentSavings: number
  equipmentTotal: number
  monthlyPlanTotal: number
  savedAt: number | null
  getSelectionCount: (type: ProductType) => number
  getQuantity: (type: ProductType, productId: string) => number
  getSelectedVariantId: (
    type: ProductType,
    productId: string,
  ) => string | undefined
  toggleStep: (step: StepId) => void
  setOpenSteps: (steps: StepId[]) => void
  setPlan: (planId: string) => void
  setVariant: (type: ProductType, product: Product, variantId: string) => void
  setQuantity: (type: ProductType, product: Product, quantity: number) => void
  saveForLater: () => void
}

export const BundleContext = createContext<BundleContextValue | null>(null)

export function useBundle() {
  const context = useContext(BundleContext)

  if (!context) {
    throw new Error('useBundle must be used within BundleProvider')
  }

  return context
}
