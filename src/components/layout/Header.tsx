import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, Phone } from 'lucide-react'
import { useCartStore } from '../../stores/cartStore'
import { navigation, siteInfo } from '../../content/siteInfo'
import { cn } from '../../lib/utils'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const itemCount = useCartStore((state) => state.getItemCount())

  return (
    <header className="sticky top-0 z-50 bg-cream-50/95 backdrop-blur-sm border-b border-sand-200">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-400 to-sage-600 flex items-center justify-center">
              <span className="text-white text-lg font-bold">ב</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-hebrew font-bold text-sage-800 text-lg">
                {siteInfo.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href || 
                (item.href !== '/' && location.pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'relative font-hebrew text-sm font-medium transition-colors py-2',
                    isActive
                      ? 'text-sage-800'
                      : 'text-sage-500 hover:text-sage-700'
                  )}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-terracotta-500 rounded-full" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Phone */}
            <a
              href={`tel:${siteInfo.phone}`}
              className="hidden sm:flex items-center gap-2 px-3 py-2 text-sage-600 hover:text-sage-800 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">{siteInfo.phone}</span>
            </a>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-sage-600 hover:text-sage-800 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-terracotta-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-2 text-sage-600 hover:text-sage-800"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-sand-200 animate-fade-in">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg font-hebrew font-medium transition-colors',
                    location.pathname === item.href
                      ? 'bg-sage-100 text-sage-700'
                      : 'text-sage-600 hover:bg-sand-100'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href={`tel:${siteInfo.phone}`}
                className="px-4 py-3 rounded-lg font-hebrew font-medium text-sage-600 hover:bg-sand-100 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {siteInfo.phone}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
