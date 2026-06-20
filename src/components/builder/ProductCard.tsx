import type { Product, ProductType } from '../../types/product'
import { resolveAssetPath } from '../../utils/assets'
import { formatCurrency, getDiscountedPrice } from '../../utils/pricing'

interface ProductCardProps {
  product: Product
  productType: ProductType
  quantity: number
  selectedVariantId?: string
  onQuantityChange: (quantity: number) => void
  onVariantChange: (variantId: string) => void
}

export default function ProductCard({
  product,
  productType,
  quantity,
  selectedVariantId,
  onQuantityChange,
  onVariantChange,
}: ProductCardProps) {
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]
  const previewImage = resolveAssetPath(selectedVariant?.image ?? product.image)
  const salePrice = getDiscountedPrice(product.price, product.discount)

  return (
    <article className={`flex flex-row gap-6 rounded-xl border bg-white p-4 ${quantity > 0 ? 'border-brand/70' : 'border-slate-200'}`}>
      <div className="relative flex w-32 shrink-0 flex-col">
        {product.discount > 0 && (
          <span className="absolute left-0 top-0 z-10 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
            Save -{product.discount}%
          </span>
        )}
        <div className="flex flex-1 items-center justify-center p-2">
          <img
            src={previewImage}
            alt={selectedVariant ? `${product.name} ${selectedVariant.name}` : product.name}
            className="max-h-full w-full object-contain"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.description}</p>
          {productType !== 'accessories' && (
            <button
              type="button"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Learn More
            </button>
          )}
        </div>

        {productType === 'cameras' && (
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant?.id
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => onVariantChange(variant.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${isSelected
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                    }`}
                >
                  {variant.image ? (
                    <img
                      src={resolveAssetPath(variant.image)}
                      alt=""
                      className="h-5 w-5 rounded object-cover"
                    />
                  ) : (
                    <span
                      className="h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: variant.color }}
                    />
                  )}
                  {variant.name}
                </button>
              )
            })}
          </div>
        )}

        <div className="mt-2 flex items-end justify-between">
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 0}
              onClick={() => onQuantityChange(Math.max(0, quantity - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-base text-slate-500 transition disabled:cursor-not-allowed disabled:opacity-50 font-semibold"
            >
              -
            </button>
            <span className="flex h-8 min-w-10 items-center justify-center px-2 text-base font-semibold text-slate-700">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => onQuantityChange(quantity + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-base text-slate-500 transition font-semibold"
            >
              +
            </button>
          </div>

          <div className="text-right">
            {product.discount > 0 && (
              <p className="text-base text-red-500 line-through">
                {formatCurrency(product.price)}
              </p>
            )}
            <p className="text-base font-bold text-gray-900">
              {formatCurrency(salePrice)}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
