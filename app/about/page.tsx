import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">About Oudish</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are dedicated to crafting the finest fragrances, itars, and essential oils for the discerning collector.
          </p>
          <p className="text-sm text-primary mt-4 tracking-wider font-semibold">SCENT FOR LIFE</p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold text-foreground">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in 2015, Oudish began as a passion project to bring authentic, luxury fragrances to fragrance
                enthusiasts worldwide. What started as a small artisanal workshop has grown into a trusted name in the
                world of perfumery.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our founder, inspired by travels across the Middle East, Europe, and Asia, sought to create fragrances
                that tell stories and evoke emotions. Each scent in our collection is meticulously crafted using the
                finest raw materials sourced from around the globe.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, Oudish stands for quality, authenticity, and elegance—a testament to our commitment to providing
                our customers with nothing but the best. Scent for Life.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/luxury-perfume-bottle-midnight-blue.jpg"
                alt="Oudish brand heritage"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-16">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="text-4xl font-bold text-primary mb-2">01</div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Craftsmanship</h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe in the art of perfumery. Every fragrance is crafted with precision, care, and passion by
                master perfumers.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-primary mb-2">02</div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                We use only the finest ingredients, ethically sourced and sustainably produced, to ensure the highest
                quality fragrances.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-primary mb-2">03</div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Authenticity</h3>
              <p className="text-muted-foreground leading-relaxed">
                We're committed to transparency and authenticity, providing genuine luxury fragrances that stand the
                test of time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-16">Our Collections</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image src="/luxury-perfume-sunset-orange-citrus.jpg" alt="Perfumes" fill className="object-cover" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Perfumes</h3>
              <p className="text-muted-foreground">
                Our signature fragrances, blended with premium concentrations for lasting elegance and sophistication.
              </p>
            </div>
            <div className="space-y-4">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image src="/luxury-itar-oil-bottle-golden.jpg" alt="Itars" fill className="object-cover" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Itars</h3>
              <p className="text-muted-foreground">
                Pure, concentrated itar extracts crafted using traditional methods for deep, complex aromas.
              </p>
            </div>
            <div className="space-y-4">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image src="/luxury-essential-oil-rose-petals.jpg" alt="Essential Oils" fill className="object-cover" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Essential Oils</h3>
              <p className="text-muted-foreground">
                Natural therapeutic oils perfect for personal care, diffusion, and holistic wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
