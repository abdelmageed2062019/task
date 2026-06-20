import {
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import { plans as planOptions } from '../data/plans'
import productsData from '../data/products.json'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type {
  BundleSelections,
  BundleState,
} from '../types/bundle'
import type {
  Product,
  ProductCollection,
  ProductType,
  StepId,
} from '../types/product'
import { BundleContext } from './useBundle'
import {
  getEquipmentSavings,
  getEquipmentSubtotal,
  getReviewSections,
  getStepSelectionCount,
} from '../utils/selectors'

const products = productsData as ProductCollection
const plans = planOptions

function createEmptySelections(): BundleSelections {
  return {
    cameras: {},
    sensors: {},
    accessories: {},
  }
}

function getDefaultVariantId(product: Product) {
  return product.variants[0]?.id
}

const initialState: BundleState = {
  openSteps: ['cameras'],
  selectedPlanId: plans[0]?.id ?? null,
  selections: createEmptySelections(),
  savedAt: null,
}

function migrateState(raw: Partial<BundleState>): BundleState {
  if (!Array.isArray(raw.openSteps)) {
    const { openStep, ...rest } = raw as Record<string, unknown>
    return {
      ...initialState,
      ...rest,
      openSteps: typeof openStep === 'string' ? [openStep as StepId] : ['cameras'],
    } as unknown as BundleState
  }
  return { ...initialState, ...raw } as BundleState
}

export function BundleProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<BundleState>(
    'bundle-builder-state',
    initialState,
    migrateState,
  )

  const toggleStep = useCallback((step: StepId) => {
    setState((current) => {
      const isOpen = current.openSteps.includes(step)
      return {
        ...current,
        openSteps: isOpen
          ? current.openSteps.filter((s) => s !== step)
          : [...current.openSteps, step],
      }
    })
  }, [setState])

  const setOpenSteps = useCallback((steps: StepId[]) => {
    setState((current) => ({
      ...current,
      openSteps: steps,
    }))
  }, [setState])

  const setPlan = useCallback((planId: string) => {
    setState((current) => ({
      ...current,
      selectedPlanId: planId,
    }))
  }, [setState])

  const setVariant = useCallback(
    (type: ProductType, product: Product, variantId: string) => {
      setState((current) => {
        const existing = current.selections[type][product.id]

        return {
          ...current,
          selections: {
            ...current.selections,
            [type]: {
              ...current.selections[type],
              [product.id]: {
                productId: product.id,
                quantity: existing?.quantity ?? 0,
                variantId,
              },
            },
          },
        }
      })
    },
    [setState],
  )

  const setQuantity = useCallback(
    (type: ProductType, product: Product, quantity: number) => {
      setState((current) => {
        const nextQuantity = Math.max(0, quantity)
        const existing = current.selections[type][product.id]

        if (nextQuantity === 0) {
          const nextTypeSelections = { ...current.selections[type] }
          delete nextTypeSelections[product.id]

          return {
            ...current,
            selections: {
              ...current.selections,
              [type]: nextTypeSelections,
            },
          }
        }

        return {
          ...current,
          selections: {
            ...current.selections,
            [type]: {
              ...current.selections[type],
              [product.id]: {
                productId: product.id,
                quantity: nextQuantity,
                variantId:
                  existing?.variantId ??
                  getDefaultVariantId(product),
              },
            },
          },
        }
      })
    },
    [setState],
  )

  const saveForLater = useCallback(() => {
    setState((current) => ({
      ...current,
      savedAt: Date.now(),
    }))
  }, [setState])

  const selectedPlan =
    plans.find((plan) => plan.id === state.selectedPlanId) ?? null

  const reviewSections = useMemo(
    () => getReviewSections(products, state.selections),
    [state.selections],
  )

  const equipmentSubtotal = useMemo(
    () => getEquipmentSubtotal(products, state.selections),
    [state.selections],
  )

  const equipmentSavings = useMemo(
    () => getEquipmentSavings(products, state.selections),
    [state.selections],
  )

  const equipmentTotal = equipmentSubtotal - equipmentSavings
  const monthlyPlanTotal = selectedPlan?.monthlyPrice ?? 0

  const getSelectionCount = useCallback(
    (type: ProductType) => getStepSelectionCount(state.selections, type),
    [state.selections],
  )

  const getQuantity = useCallback(
    (type: ProductType, productId: string) =>
      state.selections[type][productId]?.quantity ?? 0,
    [state.selections],
  )

  const getSelectedVariantId = useCallback(
    (type: ProductType, productId: string) =>
      state.selections[type][productId]?.variantId,
    [state.selections],
  )

  const value = useMemo(
    () => ({
      plans,
      products,
      openSteps: state.openSteps,
      selectedPlan,
      reviewSections,
      equipmentSubtotal,
      equipmentSavings,
      equipmentTotal,
      monthlyPlanTotal,
      savedAt: state.savedAt,
      getSelectionCount,
      getQuantity,
      getSelectedVariantId,
      toggleStep,
      setOpenSteps,
      setPlan,
      setVariant,
      setQuantity,
      saveForLater,
    }),
    [
      equipmentSavings,
      equipmentSubtotal,
      equipmentTotal,
      getQuantity,
      getSelectedVariantId,
      getSelectionCount,
      monthlyPlanTotal,
      reviewSections,
      saveForLater,
      selectedPlan,
      setOpenSteps,
      setPlan,
      setQuantity,
      setVariant,
      state.openSteps,
      state.savedAt,
      toggleStep,
    ],
  )

  return (
    <BundleContext.Provider value={value}>{children}</BundleContext.Provider>
  )
}
