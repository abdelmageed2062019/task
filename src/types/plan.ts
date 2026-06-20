export interface Plan {
  id: string
  name: string
  description: string
  monthlyPrice: number
  yearlyPrice: number
  wasPrice?: number
  badge?: string
  features: string[]
}
