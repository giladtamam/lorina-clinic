import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Leaf, Filter, ShoppingBag } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { products, productCategories } from '../content/products'
import { useCartStore } from '../stores/cartStore'
import { formatPrice } from '../lib/utils'

export function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const addItem = useCartStore((state) => state.addItem)

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory)

  const handleAddToCart = (e: React.MouseEvent, productId: string) => {
    e.preventDefault()
    const product = products.find((p) => p.id === productId)
    if (product) {
      addItem(product)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="gradient-warm py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-hebrew font-bold text-sage-900 mb-6">
              חנות המוצרים
            </h1>
            <p className="text-xl text-sage-700">
              צמחי מרפא ותערובות איכותיות לתמיכה בבריאות טבעית
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          {/* Category Filters */}
          <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-sage-500 flex-shrink-0" />
            {productCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors
                  ${
                    selectedCategory === category.id
                      ? 'bg-sage-600 text-white'
                      : 'bg-white text-sage-600 hover:bg-sage-100'
                  }
                `}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link key={product.id} to={`/shop/${product.id}`}>
                <Card hover padding="none" className="overflow-hidden group h-full">
                  <div className="relative aspect-square bg-sand-100 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-sand-400 group-hover:scale-105 transition-transform duration-300">
                      <Leaf className="w-20 h-20" />
                    </div>
                    {product.featured && (
                      <Badge
                        variant="warning"
                        className="absolute top-4 right-4"
                      >
                        מומלץ
                      </Badge>
                    )}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Badge variant="error">אזל מהמלאי</Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="text-xs text-sage-500 mb-1">
                      {productCategories.find((c) => c.id === product.category)?.name}
                    </div>
                    <h3 className="font-hebrew font-bold text-sage-900 mb-2 text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sage-600 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-sage-800">
                        {formatPrice(product.price)}
                      </span>
                      <Button
                        size="sm"
                        onClick={(e) => handleAddToCart(e, product.id)}
                        disabled={!product.inStock}
                      >
                        <ShoppingBag className="w-4 h-4" />
                        הוסף לסל
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-sage-600">לא נמצאו מוצרים בקטגוריה זו</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <Card className="bg-sage-50">
            <h3 className="font-hebrew font-bold text-sage-900 mb-4">
              מידע חשוב על המוצרים
            </h3>
            <ul className="space-y-2 text-sm text-sage-700">
              <li>
                • כל המוצרים מיוצרים מצמחים טבעיים ואיכותיים
              </li>
              <li>
                • המוצרים אינם מיועדים לאבחן, לטפל, לרפא או למנוע כל מחלה
              </li>
              <li>
                • מומלץ להתייעץ עם רופא לפני השימוש, במיוחד בהריון, הנקה או נטילת תרופות
              </li>
              <li>
                • משלוח תוך 3-5 ימי עסקים לכל הארץ
              </li>
            </ul>
          </Card>
        </div>
      </section>
    </div>
  )
}
