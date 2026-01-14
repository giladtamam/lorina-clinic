import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center gradient-warm">
      <div className="container-custom text-center">
        <div className="max-w-md mx-auto">
          <h1 className="text-8xl font-bold text-sage-300 mb-4">404</h1>
          <h2 className="text-2xl font-hebrew font-bold text-sage-900 mb-4">
            העמוד לא נמצא
          </h2>
          <p className="text-sage-600 mb-8">
            מצטערים, העמוד שחיפשתם לא קיים או הועבר למקום אחר.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/">
              <Home className="w-4 h-4" />
              לעמוד הבית
            </Button>
            <Button variant="outline" href="/contact">
              צרו קשר
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
