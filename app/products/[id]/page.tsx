import { getProduct, getProducts, type Product } from "@/app/data/products";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const product: Product | undefined = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="p-4">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-700">{product.description}</p>
      <p className="text-gray-900 font-semibold mt-2">
        ${product.price.toFixed(2)}
      </p>
    </div>
  );
}

export function generateStaticParams() {
  const products: Product[] = getProducts();

  return products.map((product) => ({
    id: product.id,
  }));
}
