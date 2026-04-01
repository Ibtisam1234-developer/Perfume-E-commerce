"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { OrderConfirmationModal } from "@/components/order-confirmation-modal"
import { products } from "@/lib/data"
import { useCart } from "@/lib/cart-context"
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react"

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart()
  const [step, setStep] = useState<"cart" | "shipping" | "payment">("cart")
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")
  const [orderTotal, setOrderTotal] = useState(0)

  const cartProducts = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.id)
      return product ? { ...product, cartQuantity: item.quantity } : null
    })
    .filter(Boolean)

  const subtotal = cartProducts.reduce((sum, p) => sum + (p?.price ?? 0) * (p?.cartQuantity ?? 0), 0)
  const shipping = subtotal > 100 ? 0 : 15
  const tax = Math.round(subtotal * 0.08 * 100) / 100
  const total = subtotal + shipping + tax

  const handlePlaceOrder = () => {
    const newOrderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    setOrderNumber(newOrderNumber)
    setOrderTotal(total)
    setShowConfirmation(true)
    clearCart()
  }

  const handleConfirmationClose = () => {
    setShowConfirmation(false)
    setStep("cart")
  }

  if (cartItems.length === 0 && step === "cart" && !showConfirmation) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>
          <div className="text-center py-20">
            <p className="text-2xl font-bold text-foreground mb-4">Your cart is empty</p>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our collection and find your perfect fragrance.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {/* Progress Steps */}
        <div className="flex gap-4 mb-12">
          <div
            className={`flex items-center gap-2 pb-4 border-b-2 ${step === "cart" ? "border-primary" : "border-border"}`}
          >
            <span className={`font-semibold ${step === "cart" ? "text-primary" : "text-muted-foreground"}`}>
              1. Cart
            </span>
          </div>
          <div
            className={`flex items-center gap-2 pb-4 border-b-2 ${step === "shipping" ? "border-primary" : "border-border"}`}
          >
            <span className={`font-semibold ${step === "shipping" ? "text-primary" : "text-muted-foreground"}`}>
              2. Shipping
            </span>
          </div>
          <div
            className={`flex items-center gap-2 pb-4 border-b-2 ${step === "payment" ? "border-primary" : "border-border"}`}
          >
            <span className={`font-semibold ${step === "payment" ? "text-primary" : "text-muted-foreground"}`}>
              3. Payment
            </span>
          </div>
        </div>

        {step === "cart" && (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartProducts.map((product) => (
                <div key={product?.id} className="flex gap-6 border-b border-border pb-6">
                  <div className="relative w-32 h-32 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={product?.image || "/placeholder.svg"}
                      alt={product?.name || ""}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{product?.name}</h3>
                      <p className="text-muted-foreground text-sm mb-2">{product?.description}</p>
                      <p className="text-xl font-bold text-accent">${product?.price}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border rounded-lg">
                        <button
                          onClick={() => updateQuantity(product?.id ?? 0, (product?.cartQuantity ?? 0) - 1)}
                          className="px-3 py-2 text-foreground hover:bg-secondary transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-2 font-semibold text-foreground border-l border-r border-border">
                          {product?.cartQuantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product?.id ?? 0, (product?.cartQuantity ?? 0) + 1)}
                          className="px-3 py-2 text-foreground hover:bg-secondary transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(product?.id ?? 0)}
                        className="p-2 text-destructive hover:bg-destructive hover:text-background rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 bg-secondary p-8 rounded-xl h-fit sticky top-20">
              <h2 className="text-2xl font-bold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between text-foreground">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-bold text-accent">${total.toFixed(2)}</span>
                </div>
              </div>

              {subtotal > 100 && (
                <p className="text-sm text-accent bg-accent bg-opacity-10 p-3 rounded-lg mb-6">
                  You've qualified for free shipping!
                </p>
              )}

              <button
                onClick={() => setStep("shipping")}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <Link
                href="/shop"
                className="block text-center mt-4 text-primary hover:text-accent transition-colors font-semibold"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}

        {step === "shipping" && (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-secondary p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Street Address"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="City"
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="ZIP Code"
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-secondary p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6">Shipping Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-primary rounded-lg cursor-pointer">
                    <input type="radio" name="shipping" defaultChecked className="w-4 h-4" />
                    <span className="ml-3 font-semibold text-foreground">Standard (5-7 business days) - Free</span>
                  </label>
                  <label className="flex items-center p-4 border-2 border-border rounded-lg cursor-pointer">
                    <input type="radio" name="shipping" className="w-4 h-4" />
                    <span className="ml-3 font-semibold text-foreground">Express (2-3 business days) - $25</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep("cart")}
                  className="flex-1 border-2 border-foreground text-foreground py-3 rounded-lg font-semibold hover:bg-foreground hover:text-background transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep("payment")}
                  className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Continue to Payment
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-1 bg-secondary p-8 rounded-xl h-fit">
              <h2 className="text-2xl font-bold text-foreground mb-6">Order Summary</h2>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between text-foreground">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-accent">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === "payment" && (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-secondary p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6">Payment Method</h2>
                <div className="space-y-3 mb-6">
                  <label className="flex items-center p-4 border-2 border-primary rounded-lg cursor-pointer">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4" />
                    <span className="ml-3 font-semibold text-foreground">Credit Card</span>
                  </label>
                  <label className="flex items-center p-4 border-2 border-border rounded-lg cursor-pointer">
                    <input type="radio" name="payment" className="w-4 h-4" />
                    <span className="ml-3 font-semibold text-foreground">PayPal</span>
                  </label>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep("shipping")}
                  className="flex-1 border-2 border-foreground text-foreground py-3 rounded-lg font-semibold hover:bg-foreground hover:text-background transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Place Order
                </button>
              </div>
            </div>

            <div className="lg:col-span-1 bg-secondary p-8 rounded-xl h-fit">
              <h2 className="text-2xl font-bold text-foreground mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {cartProducts.map((product) => (
                  <div key={product?.id} className="flex justify-between text-sm text-muted-foreground">
                    <span>
                      {product?.name} x {product?.cartQuantity}
                    </span>
                    <span>${((product?.price ?? 0) * (product?.cartQuantity ?? 0)).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-foreground font-bold pt-3 border-t border-border">
                  <span>Total</span>
                  <span className="text-accent">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <OrderConfirmationModal
        isOpen={showConfirmation}
        onClose={handleConfirmationClose}
        orderNumber={orderNumber}
        total={orderTotal}
      />

      <Footer />
    </main>
  )
}
