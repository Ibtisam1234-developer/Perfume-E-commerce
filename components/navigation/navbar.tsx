"use client"

import type React from "react"

import Link from "next/link"
import { ShoppingBag, Search, Menu, Shield, Star } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { useTheme } from "@/lib/theme-context"
import Image from "next/image"
import { useRouter } from "next/navigation"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const { cartCount } = useCart()
  const router = useRouter()

  const { theme, toggleTheme } = useTheme()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`)
      setIsSearchOpen(false)
      setSearchQuery("")
    }
  }

  return (
    <>
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10">
                <Image src="/scent-logo.svg" alt="Oudish Logo" width={40} height={40} />
              </div>
              <div className="flex flex-col">
                <div className="text-2xl font-serif font-bold text-foreground">Oudish</div>
                <div className="text-[10px] text-muted-foreground tracking-wider uppercase">Scent for Life</div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="/shop" className="text-foreground hover:text-primary transition-colors text-sm">
                Shop
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors text-sm">
                About
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors text-sm">
                Contact
              </Link>
              <Link
                href="/admin"
                className="text-foreground hover:text-primary transition-colors text-sm flex items-center gap-2"
              >
                <Shield size={16} className="text-foreground" />
                Admin
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <Search size={20} className="text-foreground" />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
                aria-label="Toggle theme"
              >
                <Star size={20} className={`text-foreground ${theme === "dark" ? "fill-foreground" : ""}`} />
              </button>
              <Link href="/cart" className="p-2 hover:bg-secondary rounded-lg transition-colors relative">
                <ShoppingBag size={20} className="text-foreground" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold border-2 border-white shadow-md">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
              <button
                className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsOpen(!isOpen)}
              >
                <Menu size={20} className="text-foreground" />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              <Link href="/shop" className="block py-2 text-foreground hover:text-primary transition-colors">
                Shop
              </Link>
              <Link href="/about" className="block py-2 text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="block py-2 text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link
                href="/admin"
                className="flex items-center gap-2 py-2 text-foreground hover:text-primary transition-colors"
              >
                <Shield size={16} />
                Admin
              </Link>
            </div>
          )}
        </div>
      </nav>

      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="bg-background rounded-lg shadow-xl max-w-2xl w-full mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for perfumes, oils, mists..."
                  className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  autoFocus
                />
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export { Navbar }
export default Navbar
