"use client"

import { CheckCircle, X } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface OrderConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  orderNumber: string
  total: number
}

export function OrderConfirmationModal({ isOpen, onClose, orderNumber, total }: OrderConfirmationModalProps) {
  const [animateIn, setAnimateIn] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setAnimateIn(true)
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div
        className={`relative bg-background rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 transform transition-all duration-300 ${
          animateIn ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <X size={24} className="text-muted-foreground" />
        </button>

        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-full animate-pulse" />
            <CheckCircle size={64} className="text-accent relative z-10" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-foreground">Order Confirmed!</h2>
          <p className="text-muted-foreground">Thank you for your purchase.</p>

          {/* Order details */}
          <div className="bg-secondary p-6 rounded-xl space-y-3 my-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="text-lg font-semibold text-foreground font-mono">{orderNumber}</p>
            </div>
            <div className="border-t border-border pt-3">
              <p className="text-sm text-muted-foreground mb-1">Order Total</p>
              <p className="text-2xl font-bold text-accent">${total.toFixed(2)}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to your inbox. You can track your order status anytime.
          </p>

          {/* Actions */}
          <div className="space-y-2 pt-4">
            <button
              onClick={onClose}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Continue Shopping
            </button>
            <Link
              href="/shop"
              className="block text-center text-primary hover:text-accent transition-colors font-semibold"
            >
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
