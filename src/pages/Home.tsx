import { Link } from 'react-router-dom'
import { ArrowLeft, Leaf, Heart, BookOpen, Award, Users, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'
import { StarRating } from '../components/ui/StarRating'
import { siteInfo, practitioner } from '../content/siteInfo'
import { testimonials } from '../content/testimonials'
import { products } from '../content/products'
import { formatPrice } from '../lib/utils'

export function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3)
  const featuredTestimonials = testimonials.slice(0, 3)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center gradient-warm overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-sage-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-terracotta-200/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sage-700 text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-terracotta-500" />
              {siteInfo.tagline}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-hebrew font-bold text-sage-900 leading-tight mb-6 animate-slide-up">
              בריאות טבעית{' '}
              <span className="text-gradient">מגוף ונפש</span>
            </h1>

            <p className="text-lg md:text-xl text-sage-700 leading-relaxed mb-8 animate-slide-up animate-delay-100">
              גישה הוליסטית לבריאות המשלבת את חכמת הרפואה הסינית המסורתית
              עם עקרונות התזונה של הרמב״ם. ליווי אישי, מוצרים צמחיים
              איכותיים וקורס דיגיטלי מקיף.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up animate-delay-200">
              <Button size="lg" href="/services">
                <ArrowLeft className="w-5 h-5" />
                קבעו פגישת ייעוץ
              </Button>
              <Button size="lg" variant="outline" href="/shop">
                לחנות המוצרים
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-sand-200 animate-slide-up animate-delay-300">
              <div className="flex items-center gap-2 text-sage-600">
                <Award className="w-5 h-5 text-terracotta-500" />
                <span className="text-sm font-medium">מעל 15 שנות ניסיון</span>
              </div>
              <div className="flex items-center gap-2 text-sage-600">
                <Users className="w-5 h-5 text-terracotta-500" />
                <span className="text-sm font-medium">500+ מטופלים מרוצים</span>
              </div>
              <div className="flex items-center gap-2 text-sage-600">
                <Heart className="w-5 h-5 text-terracotta-500" />
                <span className="text-sm font-medium">גישה אישית ומותאמת</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-4">
              איך אני יכולה לעזור לך?
            </h2>
            <p className="text-sage-600 text-lg max-w-2xl mx-auto">
              מגוון דרכים ללוות אותך בדרך לבריאות טובה יותר
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Zoom Coaching */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-sage-600" />
              </div>
              <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-3">
                ייעוץ בזום
              </h3>
              <p className="text-sage-600 mb-6">
                ליווי אישי מותאם לצרכים שלך. אבחון מצב, בניית תוכנית
                ומעקב שוטף.
              </p>
              <Button variant="outline" href="/services">
                לפרטים נוספים
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Card>

            {/* Shop */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-terracotta-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-terracotta-600" />
              </div>
              <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-3">
                מוצרים צמחיים
              </h3>
              <p className="text-sage-600 mb-6">
                תערובות תה, תמציות וקפסולות צמחיות באיכות גבוהה לתמיכה
                בבריאות.
              </p>
              <Button variant="outline" href="/shop">
                לחנות
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Card>

            {/* Course */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-sand-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-sand-700" />
              </div>
              <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-3">
                קורס דיגיטלי
              </h3>
              <p className="text-sage-600 mb-6">
                למדו את יסודות התזונה על פי הרפואה הסינית והרמב״ם בקצב
                שלכם.
              </p>
              <Button variant="outline" href="/course">
                לקורס
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding gradient-sage">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-6">
                קצת עליי
              </h2>
              <p className="text-sage-700 text-lg leading-relaxed mb-6">
                {practitioner.bio.split('\n\n')[0]}
              </p>
              <ul className="space-y-3 mb-8">
                {practitioner.credentials.slice(0, 3).map((cred, i) => (
                  <li key={i} className="flex items-center gap-3 text-sage-700">
                    <div className="w-2 h-2 bg-terracotta-500 rounded-full" />
                    {cred}
                  </li>
                ))}
              </ul>
              <Button href="/about">
                קראו עוד
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-sand-200 rounded-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-sand-400">
                  <span className="text-lg">תמונה של לורינה</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 card-shadow">
                <div className="text-3xl font-bold text-sage-700">15+</div>
                <div className="text-sm text-sage-600">שנות ניסיון</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-4">
                מוצרים נבחרים
              </h2>
              <p className="text-sage-600">צמחי מרפא ותערובות באיכות גבוהה</p>
            </div>
            <Button variant="ghost" href="/shop">
              לכל המוצרים
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link key={product.id} to={`/shop/${product.id}`}>
                <Card hover padding="none" className="overflow-hidden group">
                  <div className="aspect-square bg-sand-100 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-sand-400 group-hover:scale-105 transition-transform duration-300">
                      <Leaf className="w-16 h-16" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-hebrew font-bold text-sage-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sage-600 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-sage-800">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-sm text-terracotta-600 font-medium">
                        הוסף לסל
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-4">
              מה אומרים המטופלים
            </h2>
            <p className="text-sage-600 text-lg">
              חוויות אמיתיות של אנשים שעברו את התהליך
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="h-full">
                <StarRating rating={testimonial.rating} className="mb-4" />
                <p className="text-sage-700 leading-relaxed mb-6">
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-sand-100">
                  <div className="w-10 h-10 bg-sage-200 rounded-full flex items-center justify-center text-sage-600 font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-medium text-sage-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-sage-500">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sage-800">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-white mb-6">
            מוכנים להתחיל?
          </h2>
          <p className="text-sage-200 text-lg mb-8 max-w-2xl mx-auto">
            קבעו פגישת היכרות ללא התחייבות ונבנה יחד תוכנית מותאמת אישית לצרכים שלכם
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" href="/services">
              קבעו פגישה עכשיו
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="ghost" href="/contact" className="text-white hover:bg-sage-700">
              צרו קשר
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
