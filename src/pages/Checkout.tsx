import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CreditCard, Truck, ShieldCheck, Leaf } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input, Checkbox } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { useCartStore } from '../stores/cartStore'
import { formatPrice } from '../lib/utils'

const checkoutSchema = z.object({
  firstName: z.string().min(2, 'נא להזין שם פרטי'),
  lastName: z.string().min(2, 'נא להזין שם משפחה'),
  email: z.string().email('נא להזין כתובת מייל תקינה'),
  phone: z.string().min(9, 'נא להזין מספר טלפון תקין'),
  address: z.string().min(5, 'נא להזין כתובת מלאה'),
  city: z.string().min(2, 'נא להזין עיר'),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  terms: z.boolean().refine((val) => val === true, {
    message: 'יש לאשר את תנאי השימוש',
  }),
})

type CheckoutFormValues = z.infer<typeof checkoutSchema>

export function Checkout() {
  const navigate = useNavigate()
  const { items, getTotal, clearCart } = useCartStore()
  const [isProcessing, setIsProcessing] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  })

  const shippingCost = getTotal() >= 200 ? 0 : 30
  const total = getTotal() + shippingCost

  const onSubmit = async (_data: CheckoutFormValues) => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    clearCart()
    navigate('/checkout/success')
  }

  if (items.length === 0) {
    return (
      <div className="container-custom py-24 text-center">
        <h1 className="text-2xl font-hebrew font-bold text-sage-900 mb-4">
          סל הקניות ריק
        </h1>
        <Button href="/shop">לחנות המוצרים</Button>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <section className="gradient-warm py-8">
        <div className="container-custom">
          <h1 className="text-3xl font-hebrew font-bold text-sage-900">
            השלמת הזמנה
          </h1>
        </div>
      </section>

      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Contact */}
                <Card>
                  <h2 className="font-hebrew font-bold text-sage-900 text-lg mb-6">
                    פרטי התקשרות
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      label="שם פרטי *"
                      {...register('firstName')}
                      error={errors.firstName?.message}
                    />
                    <Input
                      label="שם משפחה *"
                      {...register('lastName')}
                      error={errors.lastName?.message}
                    />
                    <Input
                      label="מייל *"
                      type="email"
                      {...register('email')}
                      error={errors.email?.message}
                    />
                    <Input
                      label="טלפון *"
                      type="tel"
                      {...register('phone')}
                      error={errors.phone?.message}
                    />
                  </div>
                </Card>

                {/* Shipping */}
                <Card>
                  <h2 className="font-hebrew font-bold text-sage-900 text-lg mb-6">
                    כתובת למשלוח
                  </h2>
                  <div className="space-y-4">
                    <Input
                      label="כתובת מלאה *"
                      {...register('address')}
                      error={errors.address?.message}
                    />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="עיר *"
                        {...register('city')}
                        error={errors.city?.message}
                      />
                      <Input
                        label="מיקוד"
                        {...register('postalCode')}
                        error={errors.postalCode?.message}
                      />
                    </div>
                    <Input
                      label="הערות למשלוח"
                      {...register('notes')}
                      placeholder="קוד בניין, קומה, וכו׳"
                    />
                  </div>
                </Card>

                {/* Payment Info */}
                <Card className="bg-sage-50">
                  <div className="flex items-start gap-4">
                    <CreditCard className="w-6 h-6 text-sage-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-medium text-sage-900 mb-1">
                        תשלום מאובטח
                      </h3>
                      <p className="text-sm text-sage-600">
                        בשלב הבא תועברו לדף תשלום מאובטח להשלמת ההזמנה.
                        אנו תומכים בכרטיסי אשראי, Apple Pay ו-Google Pay.
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Terms */}
                <Checkbox
                  label="קראתי ואני מסכים/ה לתנאי השימוש ומדיניות הפרטיות"
                  {...register('terms')}
                  error={errors.terms?.message}
                />
              </div>

              {/* Order Summary */}
              <div>
                <Card className="sticky top-24">
                  <h2 className="font-hebrew font-bold text-sage-900 text-lg mb-4">
                    סיכום הזמנה
                  </h2>

                  {/* Items */}
                  <div className="space-y-3 mb-4">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3"
                      >
                        <div className="w-12 h-12 bg-sand-100 rounded-lg flex items-center justify-center text-sand-400">
                          <Leaf className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-sage-900 truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-sage-500">
                            כמות: {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-sage-800">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-sand-100 pt-4 space-y-2">
                    <div className="flex justify-between text-sage-600 text-sm">
                      <span>סכום ביניים</span>
                      <span>{formatPrice(getTotal())}</span>
                    </div>
                    <div className="flex justify-between text-sage-600 text-sm">
                      <span>משלוח</span>
                      <span>
                        {shippingCost === 0 ? (
                          <span className="text-green-600">חינם!</span>
                        ) : (
                          formatPrice(shippingCost)
                        )}
                      </span>
                    </div>
                    {shippingCost > 0 && (
                      <p className="text-xs text-sage-500">
                        משלוח חינם בהזמנות מעל ₪200
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between text-lg font-bold text-sage-900 pt-4 mt-4 border-t border-sand-100">
                    <span>סה״כ לתשלום</span>
                    <span>{formatPrice(total)}</span>
                  </div>

                  <Button
                    type="submit"
                    className="w-full mt-6"
                    size="lg"
                    isLoading={isProcessing}
                  >
                    <ShieldCheck className="w-5 h-5" />
                    המשך לתשלום מאובטח
                  </Button>

                  <div className="flex items-center justify-center gap-4 mt-4 text-sage-500">
                    <Truck className="w-4 h-4" />
                    <span className="text-xs">משלוח תוך 3-5 ימי עסקים</span>
                  </div>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
