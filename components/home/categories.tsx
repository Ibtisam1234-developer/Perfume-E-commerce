"use client"

import Link from "next/link"
import Image from "next/image"

const categories = [
  {
    name: "Perfumes",
    slug: "perfumes",
    image: "/luxury-perfume-sunset-orange-citrus.jpg",
    description: "Exquisite fragrance compositions",
  },
  {
    name: "Itars",
    slug: "itars",
    image: "/luxury-itar-oil-bottle-golden.jpg",
    description: "Pure concentrated extracts",
  },
  {
    name: "Essential Oils",
    slug: "oils",
    image: "/luxury-essential-oil-rose-petals.jpg",
    description: "Natural therapeutic blends",
  },
]

export function Categories() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">Our Collections</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Explore Our Categories</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group overflow-hidden rounded-xl hover:shadow-lg transition-all duration-300 relative block"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-6 text-background">
                <h3 className="text-3xl font-serif font-bold mb-2">{category.name}</h3>
                <p className="text-sm opacity-90">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
