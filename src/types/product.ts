export type ProductType = 'cameras' | 'sensors' | 'accessories'

export type StepId = ProductType | 'plan'

export interface ProductVariant {
  id: string
  name: string
  color: string
  stock: number
  image?: string
}

export interface Product {
  id: string
  name: string
  price: number
  discount: number
  description: string
  image: string
  variants: ProductVariant[]
  isRequired?: boolean
}

export type ProductCollection = Record<ProductType, Product[]>
