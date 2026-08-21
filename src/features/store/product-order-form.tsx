"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { ProductContentRequest } from "@/types/products";
import { buildProductOrderMessage, buildProductWhatsAppUrl, validateProductOrder, type ProductOrderErrors } from "./order";

export function ProductOrderForm({ categories, whatsappNumber }: { categories: ProductContentRequest[]; whatsappNumber: string }) {
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState<ProductOrderErrors>({});

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const order = { product, quantity };
    const nextErrors = validateProductOrder(order, whatsappNumber);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    window.dispatchEvent(new CustomEvent("selase:analytics", { detail: { event: "product_whatsapp_clicked", productCategory: categories.find((item) => item.category === product)?.id ?? "unknown" } }));
    window.open(buildProductWhatsAppUrl(whatsappNumber, buildProductOrderMessage(order)), "_blank", "noopener,noreferrer");
  };

  return <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_28px_90px_-48px_rgba(15,23,42,.4)] sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Availability request</p>
    <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Ask before you order</h2>
    <p className="mt-4 max-w-2xl leading-7 text-slate-600">Choose a category and quantity. WhatsApp will open with a message you can review before sending. Selase I.T. Solutions will confirm the exact product, compatibility, price and availability.</p>
    <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_10rem]">
      <label htmlFor="product-category" className="block text-sm font-semibold text-slate-800">Product category<select id="product-category" value={product} onChange={(event) => { setProduct(event.target.value); setErrors((current) => ({ ...current, product: undefined })); }} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" aria-invalid={Boolean(errors.product)} aria-describedby={errors.product ? "product-category-error" : undefined} required><option value="">Choose a category</option>{categories.map((item) => <option key={item.id} value={item.category}>{item.category}</option>)}</select>{errors.product && <span id="product-category-error" className="mt-2 block text-sm text-red-700">{errors.product}</span>}</label>
      <label htmlFor="product-quantity" className="block text-sm font-semibold text-slate-800">Quantity<input id="product-quantity" type="number" min="1" max="99" step="1" value={quantity} onChange={(event) => { setQuantity(event.currentTarget.valueAsNumber); setErrors((current) => ({ ...current, quantity: undefined })); }} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? "product-quantity-error" : undefined} required />{errors.quantity && <span id="product-quantity-error" className="mt-2 block text-sm text-red-700">{errors.quantity}</span>}</label>
    </div>
    {errors.configuration && <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900" role="alert">{errors.configuration}</p>}
    <p className="mt-5 text-sm leading-6 text-slate-500">No order data is stored on this website. Do not include passwords or sensitive information in WhatsApp.</p>
    <Button type="submit" className="mt-6 w-full sm:w-auto"><Send className="size-4" aria-hidden="true" />Order on WhatsApp</Button>
  </form>;
}
