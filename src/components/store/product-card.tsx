import Image from "next/image";
import { PackageCheck, ShoppingBag } from "lucide-react";
import type { PublishedProduct } from "@/types/products";

export function ProductCard({ product }: { product: PublishedProduct }) {
  return <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
    <div className="relative aspect-square overflow-hidden bg-slate-100"><Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
    <div className="p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{product.category}</p>
      <h2 className="mt-3 text-xl font-black text-slate-950">{product.name}</h2>
      <p className="mt-3 leading-7 text-slate-600">{product.description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <p className="font-black text-slate-950">GH₵ {product.priceGhs.toFixed(2)}</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"><PackageCheck className="size-4 text-blue-700" aria-hidden="true" />{product.availability}</span>
      </div>
      <a href="#order-request" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"><ShoppingBag className="size-4" aria-hidden="true" />Order on WhatsApp</a>
    </div>
  </article>;
}
