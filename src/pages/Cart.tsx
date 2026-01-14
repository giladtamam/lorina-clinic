import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Leaf } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useCartStore } from '../stores/cartStore'
import { formatPrice } from '../lib/utils'

export function Cart() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="container-custom py-24 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 bg-sand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-sand-400" />
          </div>
          <h1 className="text-2xl font-hebrew font-bold text-sage-900 mb-4">
            סל הקניות ריק
          </h1>
          <p className="text-sage-600 mb-8">
            טרם הוספתם מוצרים לסל. בואו נמצא משהו מתאים!
          </p>
          <Button href="/shop">
            לחנות המוצרים
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <section className="gradient-warm py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900">
            סל הקניות
          </h1>
          <p className="text-sage-600 mt-2">
            {items.length} פריטים בסל
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.product.id} className="flex gap-4">
                  <Link
                    to={`/shop/${item.product.id}`}
                    className="w-24 h-24 bg-sand-100 rounded-lg flex-shrink-0 overflow-hidden"
                  >
                    <div className="w-full h-full flex items-center justify-center text-sand-400">
                      <Leaf className="w-8 h-8" />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link to={`/shop/${item.product.id}`}>
                      <h3 className="font-hebrew font-bold text-sage-900 hover:text-sage-700">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-sage-600 mt-1 line-clamp-1">
                      {item.product.description}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-sand-300 text-sage-600 hover:bg-sage-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium text-sage-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-sand-300 text-sage-600 hover:bg-sage-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-bold text-sage-800">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-2 text-sage-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-sage-500 hover:text-red-500 transition-colors"
              >
                נקה את סל הקניות
              </button>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-24">
                <h2 className="font-hebrew font-bold text-sage-900 text-lg mb-6">
                  סיכום הזמנה
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sage-600">
                    <span>סכום ביניים</span>
                    <span>{formatPrice(getTotal())}</span>
                  </div>
                  <div className="flex justify-between text-sage-600">
                    <span>משלוח</span>
                    <span>יחושב בהמשך</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold text-sage-900 pt-4 border-t border-sand-100 mb-6">
                  <span>סה״כ</span>
                  <span>{formatPrice(getTotal())}</span>
                </div>

                <Button href="/checkout" className="w-full" size="lg">
                  המשך לתשלום
                </Button>

                <div className="mt-4 text-center">
                  <Link
                    to="/shop"
                    className="text-sm text-sage-600 hover:text-sage-800"
                  >
                    המשך בקניות
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
