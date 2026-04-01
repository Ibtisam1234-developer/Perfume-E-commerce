"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag, Heart } from "lucide-react"
import type { Product } from "@/lib/data"
import { useState, useEffect } from "react"
import { useCart } from "@/lib/cart-context"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addToCart, cartItems } = useCart()
  const [addedToCart, setAddedToCart] = useState(false)
  const [availableStock, setAvailableStock] = useState(0)

  useEffect(() => {
    // Get stock from localStorage
    const stockUpdates = JSON.parse(localStorage.getItem("product_stock_updates") || "{}")
    const totalStock = stockUpdates[product.id] ?? 50 // Default to 50

    // Get quantity in cart
    const cartItem = cartItems.find((item) => item.id === product.id)
    const cartQuantity = cartItem?.quantity || 0

    // Calculate available stock
    setAvailableStock(Math.max(0, totalStock - cartQuantity))
  }, [product.id, cartItems])

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (availableStock > 0) {
      addToCart(product.id, 1)
      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2000)
    }
  }

  return (
    <Link href={`/product/${product.id}`} className="group">
      <div
        className={`relative overflow-hidden rounded-lg bg-card mb-4 h-80 animate-slide-up animate-delay-${index * 100}`}
      >
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute inset-0 group-hover:animate-glow" />

        <div className="absolute top-4 left-4 px-3 py-1 bg-background/90 backdrop-blur-sm rounded-full shadow-md">
          <p
            className={`text-xs font-semibold ${
              availableStock === 0 ? "text-red-500" : availableStock < 10 ? "text-orange-500" : "text-green-600"
            }`}
          >
            {availableStock === 0 ? "Out of Stock" : `${availableStock} left`}
          </p>
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            setIsWishlisted(!isWishlisted)
          }}
          className="absolute top-4 right-4 p-2 bg-background rounded-full shadow-md hover:bg-primary hover:scale-110 transition-all duration-300"
        >
          <Heart size={20} className={isWishlisted ? "fill-primary text-primary animate-float" : "text-foreground"} />
        </button>

        {/* Add to cart overlay */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-end p-4 opacity-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            disabled={availableStock === 0}
            className={`w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all duration-300 transform hover:scale-105 ${
              availableStock === 0
                ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                : addedToCart
                  ? "bg-accent text-accent-foreground"
                  : "bg-primary text-primary-foreground"
            }`}
          >
            <ShoppingBag size={18} />
            {availableStock === 0 ? "Out of Stock" : addedToCart ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-primary uppercase tracking-widest font-semibold transition-all duration-300 group-hover:translate-x-1">
          {product.category}
        </p>
        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-all duration-300">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        <p className="text-xl font-bold text-accent pt-2 group-hover:scale-110 transition-transform duration-300 origin-left">
          ${product.price}
        </p>
      </div>
    </Link>
  )
}
