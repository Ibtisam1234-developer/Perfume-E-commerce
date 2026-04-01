"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary to-background min-h-[600px] md:min-h-[700px] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 z-10">
            <div className="space-y-2 animate-slide-left">
              <p className="text-accent text-sm font-semibold tracking-widest uppercase">Luxury Fragrance Collection</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Discover the Essence of Elegance
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md animate-slide-left animate-delay-100">
              Immerse yourself in our carefully curated collection of perfumes, itars, and essential oils. Each scent
              tells a story of craftsmanship and passion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-slide-left animate-delay-200">
              <Link
                href="/shop"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                Shop Collection
                <ChevronRight size={18} />
              </Link>
              <Link
                href="/about"
                className="border-2 border-foreground text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-foreground hover:text-background hover:scale-105 transition-all text-center"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] animate-float animate-delay-300">
            <video
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7815884-hd_1080_1920_25fps-tbCfzsfhVRuYoffIPcskuXWauQ9K9p.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
