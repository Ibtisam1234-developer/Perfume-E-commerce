import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"
import Image from "next/image"

function Footer() {
  return (
    <footer className="bg-foreground text-background border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 invert">
                <Image src="/scent-logo.svg" alt="Oudish Logo" width={40} height={40} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-2xl font-serif font-bold">Oudish</h3>
                <p className="text-[10px] opacity-60 tracking-wider">SCENT FOR LIFE</p>
              </div>
            </div>
            <p className="text-sm opacity-80">
              Discover the essence of elegance. Crafted with care and passion for the discerning fragrance lover.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Shop</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/shop" className="hover:opacity-100 transition-opacity">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=perfumes" className="hover:opacity-100 transition-opacity">
                  Perfumes
                </Link>
              </li>
              <li>
                <Link href="/shop?category=itars" className="hover:opacity-100 transition-opacity">
                  Itars
                </Link>
              </li>
              <li>
                <Link href="/shop?category=oils" className="hover:opacity-100 transition-opacity">
                  Essential Oils
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/about" className="hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/ibtisam.python/"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61575896602021"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <Facebook size={20} />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background border-opacity-20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 Oudish. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
export default Footer
