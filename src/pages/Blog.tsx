import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, ArrowLeft } from 'lucide-react'
import { Card, CardContent } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { articles, articleCategories } from '../content/articles'
import { formatDate } from '../lib/utils'

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((a) => a.category === selectedCategory)

  return (
    <div>
      {/* Hero */}
      <section className="gradient-warm py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-hebrew font-bold text-sage-900 mb-6">
              בלוג ומאמרים
            </h1>
            <p className="text-xl text-sage-700">
              ידע ותובנות על רפואה סינית, תזונה טבעית ואורח חיים בריא
            </p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          {/* Category Filters */}
          <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2">
            {articleCategories.map((category) => (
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

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <Link key={article.id} to={`/blog/${article.slug}`}>
                <Card hover padding="none" className="h-full overflow-hidden group">
                  <div className="aspect-[16/10] bg-sage-100 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-sage-300 group-hover:scale-105 transition-transform duration-300">
                      <span className="text-6xl font-hebrew font-bold">
                        {article.title[0]}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <Badge size="sm" className="mb-3">
                      {articleCategories.find((c) => c.id === article.category)?.name}
                    </Badge>
                    <h2 className="font-hebrew font-bold text-sage-900 text-lg mb-2 group-hover:text-sage-700 transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-sage-600 text-sm mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-sage-500">
                      <span>{formatDate(article.publishedAt)}</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-sage-600">לא נמצאו מאמרים בקטגוריה זו</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-12 bg-sage-800">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-hebrew font-bold text-white mb-4">
            רוצים לקבל תוכן חדש?
          </h2>
          <p className="text-sage-200 mb-6">
            עקבו אחרינו ברשתות החברתיות או צרו קשר להצטרפות לרשימת התפוצה
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-white hover:text-sage-200 transition-colors"
          >
            <span>צרו קשר</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
