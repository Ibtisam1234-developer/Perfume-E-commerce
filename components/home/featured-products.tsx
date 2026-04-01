"use client"

import { products } from "@/lib/data"
import { ProductCard } from "@/components/products/product-card"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function FeaturedProducts() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const featured = products.slice(0, 8)

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (featured.length - 3))
    }, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlay, featured.length])

  const handlePrev = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prev) => (prev - 1 + (featured.length - 3)) % (featured.length - 3))
  }

  const handleNext = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prev) => (prev + 1) % (featured.length - 3))
  }

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-left">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">Curated Selection</p>
          <h2 className="text-4xl md:text-5xl font-semibold text-foreground">Featured Fragrances</h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex gap-6 transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / 3 + 2)}%)`,
              }}
            >
              {featured.map((product, idx) => (
                <div
                  key={product.id}
                  className="min-w-[calc(33.333%-1rem)] animate-slide-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <ProductCard product={product} index={idx} />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 p-2 rounded-full bg-primary text-primary-foreground hover:bg-accent hover:scale-110 transition-all duration-300 hover:shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 p-2 rounded-full bg-primary text-primary-foreground hover:bg-accent hover:scale-110 transition-all duration-300 hover:shadow-lg"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: featured.length - 3 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlay(false)
                  setCurrentIndex(idx)
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-accent w-8 animate-pulse" : "bg-muted w-2 hover:bg-primary"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12 animate-slide-up animate-delay-200">
          <a
            href="/shop"
            className="inline-block text-lg font-semibold text-primary hover:text-accent transition-all duration-300 border-b-2 border-primary hover:border-accent hover:scale-105 transform"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  )
}
