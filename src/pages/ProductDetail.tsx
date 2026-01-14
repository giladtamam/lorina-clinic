import { useParams, Link } from 'react-router-dom'
import {
  Leaf,
  ShoppingBag,
  ArrowRight,
  Check,
  AlertTriangle,
  Truck,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { products, productCategories } from '../content/products'
import { useCartStore } from '../stores/cartStore'
import { formatPrice } from '../lib/utils'

export function ProductDetail() {
  const { productId } = useParams()
  const addItem = useCartStore((state) => state.addItem)

  const product = products.find((p) => p.id === productId)

  if (!product) {
    return (
      <div className="container-custom py-24 text-center">
        <h1 className="text-2xl font-hebrew font-bold text-sage-900 mb-4">
          המוצר לא נמצא
        </h1>
        <Button href="/shop">חזרה לחנות</Button>
      </div>
    )
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-sand-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-sage-600">
            <Link to="/" className="hover:text-sage-800">
              בית
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-sage-800">
              חנות
            </Link>
            <span>/</span>
            <span className="text-sage-800">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div>
              <div className="aspect-square bg-sand-100 rounded-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-sand-400">
                  <Leaf className="w-32 h-32" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="mb-2">
                <Badge>
                  {productCategories.find((c) => c.id === product.category)?.name}
                </Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-4">
                {product.name}
              </h1>

              <p className="text-lg text-sage-700 mb-6">{product.description}</p>

              <div className="text-3xl font-bold text-sage-800 mb-6">
                {formatPrice(product.price)}
              </div>

              <div className="flex gap-4 mb-8">
                <Button
                  size="lg"
                  onClick={() => addItem(product)}
                  disabled={!product.inStock}
                  className="flex-1"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {product.inStock ? 'הוסף לסל' : 'אזל מהמלאי'}
                </Button>
                <Button size="lg" variant="outline" href="/cart">
                  לסל הקניות
                </Button>
              </div>

              {/* Quick Info */}
              <div className="flex items-center gap-6 py-4 border-y border-sand-100 mb-6">
                <div className="flex items-center gap-2 text-sage-600">
                  <Truck className="w-5 h-5" />
                  <span className="text-sm">משלוח תוך 3-5 ימים</span>
                </div>
                <div className="flex items-center gap-2 text-sage-600">
                  <Check className="w-5 h-5" />
                  <span className="text-sm">אחריות איכות</span>
                </div>
              </div>

              {/* Ingredients */}
              {product.ingredients.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-hebrew font-bold text-sage-900 mb-3">
                    רכיבים
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-sage-50 text-sage-700 rounded-full text-sm"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Usage */}
              <div className="mb-6">
                <h3 className="font-hebrew font-bold text-sage-900 mb-3">
                  הוראות שימוש
                </h3>
                <p className="text-sage-700">{product.usage}</p>
              </div>

              {/* Warnings */}
              {product.warnings && (
                <Card className="bg-amber-50 border border-amber-200">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-amber-800 mb-1">
                        אזהרות ומידע חשוב
                      </h4>
                      <p className="text-sm text-amber-700">{product.warnings}</p>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-cream-50">
          <div className="container-custom">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-hebrew font-bold text-sage-900">
                מוצרים דומים
              </h2>
              <Button variant="ghost" href="/shop">
                לכל המוצרים
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid sm:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/shop/${relatedProduct.id}`}>
                  <Card hover padding="none" className="overflow-hidden">
                    <div className="aspect-square bg-sand-100">
                      <div className="w-full h-full flex items-center justify-center text-sand-400">
                        <Leaf className="w-16 h-16" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-hebrew font-bold text-sage-900 mb-1">
                        {relatedProduct.name}
                      </h3>
                      <span className="text-lg font-bold text-sage-800">
                        {formatPrice(relatedProduct.price)}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
