import type { Plan } from './plan'
import type { Product, ProductType, ProductVariant, StepId } from './product'

export interface SelectedProductEntry {
  productId: string
  variantId?: string
  quantity: number
}

export type BundleSelections = Record<
  ProductType,
  Record<string, SelectedProductEntry>
>

export interface BundleState {
  openSteps: StepId[]
  selectedPlanId: string | null
  selections: BundleSelections
  savedAt: number | null
}

export interface ReviewItem {
  type: ProductType
  product: Product
  variant?: ProductVariant
  quantity: number
  unitPrice: number
  lineTotal: number
  savings: number
}

export interface ReviewSectionData {
  id: ProductType
  title: string
  items: ReviewItem[]
}

export interface ReviewPlanData {
  title: string
  plan: Plan | null
}
