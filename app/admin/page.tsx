"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Shield, Package, AlertTriangle, CheckCircle, XCircle, Edit2, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { products as allProducts, type Product } from "@/lib/data"
import { useCart } from "@/lib/cart-context"
import Image from "next/image"
import Navbar from "@/components/navigation/navbar"
import Footer from "@/components/navigation/footer"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [products, setProducts] = useState<Product[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editValue, setEditValue] = useState("")
  const { cartItems } = useCart()

  const loadProducts = () => {
    const stockUpdates = JSON.parse(localStorage.getItem("product_stock_updates") || "{}")
    return allProducts.map((product) => ({
      ...product,
      stock: stockUpdates[product.id] ?? product.stock,
    }))
  }

  useEffect(() => {
    const auth = sessionStorage.getItem("admin_authenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    setProducts(loadProducts())
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "ibtisam123") {
      setIsAuthenticated(true)
      sessionStorage.setItem("admin_authenticated", "true")
      setError("")
    } else {
      setError("Invalid password")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem("admin_authenticated")
    setPassword("")
  }

  const updateStock = (productId: number, change: number) => {
    const product = products.find((p) => p.id === productId)
    if (product) {
      const newStock = Math.max(0, (product.stock || 0) + change)
      const stockUpdates = JSON.parse(localStorage.getItem("product_stock_updates") || "{}")
      stockUpdates[productId] = newStock
      localStorage.setItem("product_stock_updates", JSON.stringify(stockUpdates))
      setProducts(loadProducts())
    }
  }

  const startEdit = (productId: number, currentStock: number) => {
    setEditingId(productId)
    setEditValue(currentStock.toString())
  }

  const saveEdit = (productId: number) => {
    const newStock = Number.parseInt(editValue)
    if (!isNaN(newStock) && newStock >= 0) {
      const stockUpdates = JSON.parse(localStorage.getItem("product_stock_updates") || "{}")
      stockUpdates[productId] = newStock
      localStorage.setItem("product_stock_updates", JSON.stringify(stockUpdates))
      setProducts(loadProducts())
    }
    setEditingId(null)
  }

  const getCartQuantityForProduct = (productId: number) => {
    const item = cartItems.find((i) => i.id === productId)
    return item ? item.quantity : 0
  }

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: "Out of Stock", color: "text-red-600", icon: XCircle }
    if (stock <= 10) return { label: "Low Stock", color: "text-orange-600", icon: AlertTriangle }
    return { label: "In Stock", color: "text-green-600", icon: CheckCircle }
  }

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-secondary/30">
          <div className="bg-background p-8 rounded-2xl shadow-lg w-full max-w-md border border-border">
            <div className="flex items-center justify-center mb-6">
              <Shield size={48} className="text-primary" />
            </div>
            <h1 className="text-2xl font-semibold text-center mb-6 text-foreground">Admin Access</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-muted-foreground mb-2">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full"
                />
              </div>
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const inStockCount = products.filter((p) => p.stock > 0).length
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 10).length
  const outOfStockCount = products.filter((p) => p.stock === 0).length

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-foreground mb-2">Inventory Management</h1>
              <p className="text-muted-foreground">Manage product stock levels and monitor inventory</p>
            </div>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-background p-6 rounded-xl border border-border">
              <div className="flex items-center gap-3 mb-2">
                <Package className="text-primary" size={24} />
                <h3 className="text-sm font-medium text-muted-foreground">Total Products</h3>
              </div>
              <p className="text-3xl font-semibold text-foreground">{products.length}</p>
            </div>
            <div className="bg-background p-6 rounded-xl border border-border">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="text-green-600" size={24} />
                <h3 className="text-sm font-medium text-muted-foreground">In Stock</h3>
              </div>
              <p className="text-3xl font-semibold text-foreground">{inStockCount}</p>
            </div>
            <div className="bg-background p-6 rounded-xl border border-border">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="text-orange-600" size={24} />
                <h3 className="text-sm font-medium text-muted-foreground">Low Stock</h3>
              </div>
              <p className="text-3xl font-semibold text-foreground">{lowStockCount}</p>
            </div>
            <div className="bg-background p-6 rounded-xl border border-border">
              <div className="flex items-center gap-3 mb-2">
                <XCircle className="text-red-600" size={24} />
                <h3 className="text-sm font-medium text-muted-foreground">Out of Stock</h3>
              </div>
              <p className="text-3xl font-semibold text-foreground">{outOfStockCount}</p>
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-background rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Product</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Stock</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">In Cart</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Available</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((product) => {
                    const status = getStockStatus(product.stock)
                    const StatusIcon = status.icon
                    const cartQty = getCartQuantityForProduct(product.id)
                    const availableStock = product.stock - cartQty

                    return (
                      <tr key={product.id} className="hover:bg-secondary/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              width={48}
                              height={48}
                              className="rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium text-foreground">{product.name}</p>
                              <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground capitalize">{product.category}</td>
                        <td className="px-6 py-4 text-sm font-medium text-foreground">${product.price}</td>
                        <td className="px-6 py-4">
                          {editingId === product.id ? (
                            <div className="flex items-center gap-2">
                              <Input
                                type="number"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-20"
                                min="0"
                              />
                              <Button size="sm" onClick={() => saveEdit(product.id)}>
                                Save
                              </Button>
                            </div>
                          ) : (
                            <span className="text-sm font-semibold text-foreground">{product.stock}</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {cartQty > 0 ? (
                            <span className="text-sm font-medium text-orange-600">{cartQty}</span>
                          ) : (
                            <span className="text-sm text-muted-foreground">0</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-sm font-semibold ${availableStock <= 0 ? "text-red-600" : "text-foreground"}`}
                          >
                            {availableStock}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <StatusIcon size={16} className={status.color} />
                            <span className={`text-sm font-medium ${status.color}`}>{status.label}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateStock(product.id, -1)}
                              disabled={product.stock === 0}
                            >
                              <Minus size={14} />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => updateStock(product.id, 1)}>
                              <Plus size={14} />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => startEdit(product.id, product.stock)}>
                              <Edit2 size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
