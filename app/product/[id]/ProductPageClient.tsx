"use client"

import { useState, useEffect } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { products } from "@/lib/data"
import { useCart } from "@/lib/cart-context"
import { ShoppingBag, Heart, Share2, ChevronLeft } from "lucide-react"

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPageClient({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === Number.parseInt(params.id))
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addToCart, cartItems } = useCart()
  const [addedToCart, setAddedToCart] = useState(false)
  const [availableStock, setAvailableStock] = useState(0)

  useEffect(() => {
    if (!product) return

    // Get stock from localStorage
    const stockUpdates = JSON.parse(localStorage.getItem("product_stock_updates") || "{}")
    const totalStock = stockUpdates[product.id] ?? 50 // Default to 50

    // Get quantity in cart
    const cartItem = cartItems.find((item) => item.id === product.id)
    const cartQuantity = cartItem?.quantity || 0

    // Calculate available stock
    setAvailableStock(Math.max(0, totalStock - cartQuantity))
  }, [product, cartItems])

  if (!product) {
    notFound()
  }

  // Related products
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  const handleAddToCart = () => {
    if (availableStock >= quantity) {
      addToCart(product.id, quantity)
      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2000)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ChevronLeft size={18} />
          Back to Shop
        </Link>

        {/* Product Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Image Section */}
          <div className="relative bg-secondary rounded-xl overflow-hidden h-96 md:h-[600px]">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              {/* Header */}
              <div>
                <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">{product.category}</p>
                <h1 className="text-5xl font-serif font-bold text-foreground mb-2">{product.name}</h1>
                <p className="text-3xl font-bold text-accent">${product.price}</p>
              </div>

              <div className="flex items-center gap-3 py-3 px-4 bg-secondary rounded-lg">
                <div
                  className={`w-3 h-3 rounded-full ${
                    availableStock === 0 ? "bg-red-500" : availableStock < 10 ? "bg-orange-500" : "bg-green-500"
                  }`}
                />
                <p
                  className={`font-semibold ${
                    availableStock === 0 ? "text-red-500" : availableStock < 10 ? "text-orange-500" : "text-green-600"
                  }`}
                >
                  {availableStock === 0
                    ? "Out of Stock"
                    : availableStock < 10
                      ? `Only ${availableStock} left in stock!`
                      : `${availableStock} in stock`}
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
                <p className="text-sm text-muted-foreground">
                  Premium crafted fragrance with exceptional longevity and projection.
                </p>
              </div>

              {/* Fragrance Notes */}
              <div className="space-y-4 py-6 border-t border-b border-border">
                <div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-2">Top Notes</h3>
                  <p className="text-muted-foreground">{product.notes.top.join(", ")}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-2">Heart Notes</h3>
                  <p className="text-muted-foreground">{product.notes.heart.join(", ")}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-2">Base Notes</h3>
                  <p className="text-muted-foreground">{product.notes.base.join(", ")}</p>
                </div>
              </div>

              {/* Quantity and Actions */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-foreground">Quantity:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-foreground hover:bg-secondary transition-colors"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 text-foreground font-semibold border-l border-r border-border">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(availableStock, quantity + 1))}
                      disabled={quantity >= availableStock}
                      className="px-4 py-2 text-foreground hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={availableStock === 0 || quantity > availableStock}
                    className={`flex-1 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-lg ${
                      availableStock === 0 || quantity > availableStock
                        ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                        : addedToCart
                          ? "bg-accent text-accent-foreground"
                          : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <ShoppingBag size={20} />
                    {availableStock === 0 ? "Out of Stock" : addedToCart ? "Added to Cart!" : "Add to Cart"}
                  </button>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="px-6 py-4 border-2 border-foreground text-foreground rounded-lg font-semibold hover:bg-foreground hover:text-background transition-colors"
                  >
                    <Heart size={20} className={isWishlisted ? "fill-current" : ""} />
                  </button>
                  <button className="px-6 py-4 border-2 border-foreground text-foreground rounded-lg font-semibold hover:bg-foreground hover:text-background transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              {/* Shipping Info */}
              <div className="space-y-2 text-sm text-muted-foreground bg-secondary p-4 rounded-lg">
                <p>✓ Free shipping on orders over $100</p>
                <p>✓ Luxury gift wrapping available</p>
                <p>✓ 30-day returns on unopened items</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="py-12 border-t border-border">
            <h2 className="text-3xl font-bold text-foreground mb-8">Related Products</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.id} href={`/product/${p.id}`} className="group">
                  <div className="relative bg-secondary rounded-lg overflow-hidden h-72 mb-4">
                    <Image
                      src={p.image || "/placeholder.svg"}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xl font-bold text-accent">${p.price}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </main>
  )
}
