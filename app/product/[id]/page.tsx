import { products } from "@/lib/data"
import ProductPageClient from "./ProductPageClient"

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params
  return <ProductPageClient params={resolvedParams} />
}
