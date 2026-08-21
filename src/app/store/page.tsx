import type { Metadata } from "next";
import { Boxes, MessageCircleMore, ShieldCheck } from "lucide-react";
import { Container, Section } from "@/components/layout/container";
import { ProductCard } from "@/components/store/product-card";
import { ProductContentRequest } from "@/components/store/product-content-request";
import { EmptyState } from "@/components/ui/status";
import { siteConfig } from "@/config/site";
import { productContentRequests, products } from "@/data/products";
import { ProductOrderForm } from "@/features/store/product-order-form";

export const metadata: Metadata = {
  title: "Store",
  description: "Request laptop batteries, chargers, batteries and selected computer accessories from Selase I.T. Solutions through WhatsApp.",
  alternates: { canonical: "/store" },
  robots: { index: false, follow: true },
};

export default function StorePage() {
  return <>
    <section className="border-b border-slate-200 bg-slate-950 py-20 text-white sm:py-28"><Container><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-300">Simple product enquiries</p><h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-.05em] text-balance sm:text-7xl">Technology essentials, ordered through WhatsApp.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">Browse the product categories being prepared, then ask Selase I.T. Solutions to confirm the right item, compatibility, current price and availability before ordering.</p></Container></section>

    <Section className="bg-blue-50"><Container><div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-center"><div><ShieldCheck className="size-9 text-blue-700" aria-hidden="true" /><p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-blue-700">Clear before checkout</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">No unverified prices or stock claims.</h2></div><div className="rounded-2xl border border-blue-200 bg-white p-6 sm:p-8"><p className="leading-8 text-slate-600">Version 1 uses WhatsApp instead of a cart or payment system. Product details will be published only when the exact item, description, price, availability and approved photograph are supplied.</p></div></div></Container></Section>

    <Section><Container><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Product catalogue</p><h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Verified products will appear here</h2></div><span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">Inventory details pending</span></div>{products.length > 0 ? <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="mt-10"><EmptyState title="No verified products published yet" message="Models, descriptions, prices, stock status and approved photographs are still needed. You can request availability by category below." /></div>}</Container></Section>

    <Section className="border-y border-slate-200 bg-slate-50"><Container><div className="max-w-3xl"><Boxes className="size-8 text-blue-700" aria-hidden="true" /><p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-blue-700">Initial categories</p><h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Product content required</h2><p className="mt-5 text-lg leading-8 text-slate-600">These are approved category requests, not claims that a particular item is currently in stock.</p></div><div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{productContentRequests.map((request) => <ProductContentRequest key={request.id} request={request} />)}</div></Container></Section>

    <Section id="order-request"><Container><div className="mb-8 flex items-center gap-3"><MessageCircleMore className="size-7 text-blue-700" aria-hidden="true" /><p className="font-bold text-slate-900">Confirm the product before making any payment.</p></div><ProductOrderForm categories={productContentRequests} whatsappNumber={siteConfig.whatsappNumber} /></Container></Section>
  </>;
}
