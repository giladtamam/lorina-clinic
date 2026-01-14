import { useParams, Link } from 'react-router-dom'
import { Clock, ArrowRight, Facebook, Twitter } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { articles, articleCategories } from '../content/articles'
import { formatDate } from '../lib/utils'

export function Article() {
  const { slug } = useParams()

  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div className="container-custom py-24 text-center">
        <h1 className="text-2xl font-hebrew font-bold text-sage-900 mb-4">
          המאמר לא נמצא
        </h1>
        <Button href="/blog">חזרה לבלוג</Button>
      </div>
    )
  }

  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 2)

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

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
            <Link to="/blog" className="hover:text-sage-800">
              בלוג
            </Link>
            <span>/</span>
            <span className="text-sage-800 truncate max-w-[200px]">
              {article.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <section className="gradient-warm py-12 md:py-20">
        <div className="container-custom max-w-3xl">
          <Badge className="mb-4">
            {articleCategories.find((c) => c.id === article.category)?.name}
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-hebrew font-bold text-sage-900 mb-6">
            {article.title}
          </h1>
          <p className="text-xl text-sage-700 mb-6">{article.excerpt}</p>
          <div className="flex items-center gap-6 text-sage-600">
            <span>{formatDate(article.publishedAt)}</span>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <article className="lg:col-span-3">
              <div className="prose prose-sage prose-lg max-w-none">
                {/* Parse and render markdown content */}
                {article.content.split('\n\n').map((block, i) => {
                  if (block.startsWith('# ')) {
                    return (
                      <h1
                        key={i}
                        className="text-3xl font-hebrew font-bold text-sage-900 mt-8 mb-4"
                      >
                        {block.slice(2)}
                      </h1>
                    )
                  }
                  if (block.startsWith('## ')) {
                    return (
                      <h2
                        key={i}
                        className="text-2xl font-hebrew font-bold text-sage-900 mt-8 mb-4"
                      >
                        {block.slice(3)}
                      </h2>
                    )
                  }
                  if (block.startsWith('### ')) {
                    return (
                      <h3
                        key={i}
                        className="text-xl font-hebrew font-bold text-sage-900 mt-6 mb-3"
                      >
                        {block.slice(4)}
                      </h3>
                    )
                  }
                  if (block.startsWith('- ')) {
                    const items = block.split('\n').filter((line) => line.startsWith('- '))
                    return (
                      <ul key={i} className="list-disc list-inside space-y-2 my-4">
                        {items.map((item, j) => (
                          <li key={j} className="text-sage-700">
                            {item.slice(2)}
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  if (block.startsWith('**') && block.endsWith('**')) {
                    return (
                      <p key={i} className="font-bold text-sage-900 my-4">
                        {block.slice(2, -2)}
                      </p>
                    )
                  }
                  return (
                    <p key={i} className="text-sage-700 leading-relaxed my-4">
                      {block}
                    </p>
                  )
                })}
              </div>

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-sand-100">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-sand-100 text-sage-600 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8 flex items-center gap-4">
                <span className="text-sage-600">שתפו:</span>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-sand-100 rounded-lg text-sage-600 hover:bg-sage-100 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${article.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-sand-100 rounded-lg text-sage-600 hover:bg-sage-100 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA Card */}
                <Card className="bg-sage-50">
                  <h3 className="font-hebrew font-bold text-sage-900 mb-3">
                    רוצים ללמוד עוד?
                  </h3>
                  <p className="text-sm text-sage-600 mb-4">
                    הצטרפו לקורס המקיף שלנו על תזונה ורפואה סינית
                  </p>
                  <Button size="sm" href="/course" className="w-full">
                    לקורס
                  </Button>
                </Card>

                {/* Related Articles */}
                {relatedArticles.length > 0 && (
                  <div>
                    <h3 className="font-hebrew font-bold text-sage-900 mb-4">
                      מאמרים קשורים
                    </h3>
                    <div className="space-y-4">
                      {relatedArticles.map((related) => (
                        <Link
                          key={related.id}
                          to={`/blog/${related.slug}`}
                          className="block group"
                        >
                          <h4 className="text-sage-800 group-hover:text-sage-600 transition-colors mb-1">
                            {related.title}
                          </h4>
                          <span className="text-sm text-sage-500">
                            {related.readTime}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Back to Blog */}
      <section className="py-8 bg-sand-50">
        <div className="container-custom">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sage-600 hover:text-sage-800 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>חזרה לכל המאמרים</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
