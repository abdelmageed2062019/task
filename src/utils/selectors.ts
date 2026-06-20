import type {
  BundleSelections,
  ReviewItem,
  ReviewSectionData,
} from '../types/bundle'
import type { Product, ProductCollection, ProductType } from '../types/product'
import {
  getDiscountAmount,
  getDiscountedPrice,
  getLineTotal,
} from './pricing'

const sectionTitles: Record<ProductType, string> = {
  cameras: 'Cameras',
  sensors: 'Sensors',
  accessories: 'Accessories',
}

function getProductById(
  products: ProductCollection,
  type: ProductType,
  productId: string,
) {
  return products[type].find((product) => product.id === productId)
}

function createReviewItem(
  type: ProductType,
  product: Product,
  quantity: number,
  variantId?: string,
): ReviewItem {
  const variant =
    product.variants.find((item) => item.id === variantId) ?? product.variants[0]
  const unitPrice = getDiscountedPrice(product.price, product.discount)
  const savings = getLineTotal(
    getDiscountAmount(product.price, product.discount),
    quantity,
  )

  return {
    type,
    product,
    variant,
    quantity,
    unitPrice,
    lineTotal: getLineTotal(unitPrice, quantity),
    savings,
  }
}

export function getStepSelectionCount(
  selections: BundleSelections,
  type: ProductType,
) {
  return Object.values(selections[type]).reduce(
    (total, entry) => total + entry.quantity,
    0,
  )
}

export function getReviewSections(
  products: ProductCollection,
  selections: BundleSelections,
) {
  return (Object.keys(selections) as ProductType[])
    .map((type) => {
      const items = Object.values(selections[type])
        .filter((entry) => entry.quantity > 0)
        .map((entry) => {
          const product = getProductById(products, type, entry.productId)

          return product
            ? createReviewItem(type, product, entry.quantity, entry.variantId)
            : null
        })
        .filter((item): item is ReviewItem => item !== null)

      return {
        id: type,
        title: sectionTitles[type],
        items,
      } satisfies ReviewSectionData
    })
    .filter((section) => section.items.length > 0)
}

export function getEquipmentSubtotal(
  products: ProductCollection,
  selections: BundleSelections,
) {
  return (Object.keys(selections) as ProductType[]).reduce((total, type) => {
    const typeTotal = Object.values(selections[type]).reduce((sum, entry) => {
      const product = getProductById(products, type, entry.productId)

      return product ? sum + product.price * entry.quantity : sum
    }, 0)

    return total + typeTotal
  }, 0)
}

export function getEquipmentSavings(
  products: ProductCollection,
  selections: BundleSelections,
) {
  return (Object.keys(selections) as ProductType[]).reduce((total, type) => {
    const typeTotal = Object.values(selections[type]).reduce((sum, entry) => {
      const product = getProductById(products, type, entry.productId)

      if (!product) {
        return sum
      }

      return (
        sum +
        getLineTotal(
          getDiscountAmount(product.price, product.discount),
          entry.quantity,
        )
      )
    }, 0)

    return total + typeTotal
  }, 0)
}
