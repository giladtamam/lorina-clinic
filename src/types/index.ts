// Product Types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  currency: 'ILS'
  images: string[]
  ingredients: string[]
  usage: string
  warnings: string
  category: ProductCategory
  inStock: boolean
  featured?: boolean
}

export type ProductCategory = 'teas' | 'tinctures' | 'capsules' | 'bundles'

// Service Types
export interface Service {
  id: string
  name: string
  description: string
  duration: string
  price: number
  sessions: number
  includes: string[]
  popular?: boolean
}

// Course Types
export interface Course {
  id: string
  title: string
  subtitle: string
  description: string
  price: number
  currency: 'ILS'
  duration: string
  modules: CourseModule[]
  outcomes: string[]
  audience: string[]
  requirements: string[]
  instructor: string
}

export interface CourseModule {
  id: string
  title: string
  lessons: CourseLesson[]
}

export interface CourseLesson {
  id: string
  title: string
  duration: string
  videoUrl?: string
  description?: string
}

// Testimonial Types
export interface Testimonial {
  id: string
  name: string
  location?: string
  content: string
  rating: number
  service?: string
  date: string
}

// Article Types
export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: ArticleCategory
  publishedAt: string
  readTime: string
  image?: string
  tags: string[]
}

export type ArticleCategory = 'tcm' | 'nutrition' | 'wellness'

// Booking Types
export interface BookingSlot {
  date: string
  time: string
  available: boolean
}

export interface Booking {
  id: string
  serviceId: string
  date: string
  time: string
  clientName: string
  clientEmail: string
  clientPhone: string
  notes?: string
  intakeForm: IntakeFormData
  status: 'pending' | 'confirmed' | 'cancelled'
}

export interface IntakeFormData {
  age: string
  gender: string
  mainConcerns: string
  currentMedications: string
  allergies: string
  previousTreatments: string
  goals: string
  consent: boolean
}

// Cart Types
export interface CartItem {
  product: Product
  quantity: number
}

// Contact Form Types
export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

// FAQ Types
export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}
