export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

export function roundCurrency(value: number) {
  return Math.round(value * 100) / 100
}

export function getDiscountAmount(price: number, discount: number) {
  return roundCurrency(price * (discount / 100))
}

export function getDiscountedPrice(price: number, discount: number) {
  return roundCurrency(price - getDiscountAmount(price, discount))
}

export function getLineTotal(value: number, quantity: number) {
  return roundCurrency(value * quantity)
}
