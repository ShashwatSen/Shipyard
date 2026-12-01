import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct, getProducts, type Product } from "@/app/data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p>Loading reviews…</p>,
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found | ShipYard" };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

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

      <Reviews productId={product.id} />
    </div>
  );
}

export function generateStaticParams() {
  const products: Product[] = getProducts();

  return products.map((product) => ({
    id: product.id,
  }));
}
