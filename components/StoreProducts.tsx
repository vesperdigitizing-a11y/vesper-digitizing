"use client";

import { useState } from "react";
import OptimizedImage from "./OptimizedImage";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search } from "./icons";
import AddToCartButton from "./AddToCartButton";
import ScrollReveal from "./ScrollReveal";
import ImagePreviewModal, { type PreviewImage } from "./ImagePreviewModal";
import {
  PRODUCTS,
  BADGE_STYLES,
  BADGE_LABELS,
  formatPrice,
  type ProductBadge,
} from "@/lib/products";

type Tab = "all" | ProductBadge;

const TABS: { label: string; value: Tab }[] = [
  { label: "All Products", value: "all" },
  { label: "Best Seller", value: "best" },
  { label: "New Arrivals", value: "new" },
  { label: "On Sale", value: "sale" },
];

export default function StoreProducts() {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const category = searchParams.get("category") || "all";
  const [maxPrice, setMaxPrice] = useState(50);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const handleTypeChange = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  const setCategory = (newCat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newCat === "all") {
      params.delete("category");
    } else {
      params.set("category", newCat);
    }
    router.replace(`${pathname}?${params.toString()}#products`, { scroll: false });
  };

  const filtered = PRODUCTS.filter((p) => {
    if (activeTab !== "all" && p.badge !== activeTab) return false;
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (category !== "all" && p.category !== category) return false;
    if (p.price > maxPrice) return false;
    if (selectedTypes.length > 0 && (!p.embroideryType || !selectedTypes.includes(p.embroideryType))) return false;
    return true;
  });

  return (
    <section id="products" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8102e]">
            <span className="h-px w-6 bg-current opacity-60" />
            Featured Products
            <span className="h-px w-6 bg-current opacity-60" />
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
            Explore Our Designs
          </h2>
        </div>

        {/* Product tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`relative overflow-hidden rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-all duration-300 sm:text-sm ${activeTab === tab.value
                  ? "bg-[#c8102e] text-white shadow-[0_8px_20px_-6px_rgba(200,16,46,0.5)]"
                  : "border border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#c8102e] hover:text-[#c8102e]"
                }`}
            >
              {/* Shine sweep on active */}
              {activeTab === tab.value && (
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 hover:translate-x-full" />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Layout: filters sidebar + product grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
          {/* Filters sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1a1a1a]">
                Filters
              </h3>

              <div className="relative mt-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="h-10 w-full rounded-md border border-[#e5e7eb] pl-9 pr-3 text-sm outline-none transition-colors focus:border-[#c8102e] focus:ring-2 focus:ring-[#c8102e]/10"
                />
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
                  Category
                </h4>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 h-10 w-full rounded-md border border-[#e5e7eb] px-3 text-sm text-[#6b7280] outline-none transition-colors focus:border-[#c8102e]"
                >
                  <option value="all">All Categories</option>
                  <option value="patch-digitizing">Patches</option>
                </select>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
                  Price Range
                </h4>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="mt-3 w-full accent-[#c8102e]"
                />
                <div className="mt-1 flex justify-between text-xs text-[#6b7280]">
                  <span>$0</span>
                  <span className="font-bold text-[#c8102e]">Up to ${maxPrice}</span>
                  <span>$50+</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
                  Embroidery Type
                </h4>
                <div className="mt-2 flex flex-col gap-2">
                  {["Flat", "3D Puff", "Applique", "Chenille"].map((t) => (
                    <label key={t} className="flex cursor-pointer items-center gap-2 text-sm text-[#6b7280] transition-colors hover:text-[#1a1a1a]">
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-[#c8102e]"
                        checked={selectedTypes.includes(t)}
                        onChange={() => handleTypeChange(t)}
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveTab("all");
                  setQuery("");
                  setCategory("all");
                  setMaxPrice(50);
                  setSelectedTypes([]);
                }}
                className="mt-6 w-full rounded-md border border-[#c8102e] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#c8102e] transition-all hover:bg-[#c8102e] hover:text-white"
              >
                Clear Filters
              </button>
            </div>
          </aside>

          {/* Product grid */}
          <div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <article
                  key={p.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#c8102e]/30 hover:shadow-2xl"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#f5f5f5]">
                    <Link
                      href={`/product/${p.slug}`}
                      className="absolute inset-0 z-0"
                      aria-label={p.name}
                    >
                      <OptimizedImage
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </Link>
                    {p.badge && (
                      <span className={`absolute left-3 top-3 z-10 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider shadow-md ${BADGE_STYLES[p.badge]}`}>
                        {BADGE_LABELS[p.badge]}
                      </span>
                    )}

                    {/* Hover overlay with modern actions */}
                    <div className="absolute inset-0 z-10 pointer-events-none flex items-end justify-center bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="pointer-events-auto mb-4 flex gap-2">
                        <Link
                          href={`/product/${p.slug}`}
                          className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] shadow-md backdrop-blur transition hover:bg-[#c8102e] hover:text-white"
                        >
                          Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            const idx = filtered.indexOf(p);
                            setPreviewIndex(idx);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#c8102e]/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md backdrop-blur transition hover:bg-[#a30d24]"
                        >
                          Preview
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <Link
                      href={`/product/${p.slug}`}
                      className="font-display text-sm font-bold text-[#1a1a1a] transition-colors hover:text-[#c8102e] sm:text-base"
                    >
                      {p.name}
                    </Link>
                    <p className="mt-1 text-xs text-[#6b7280] line-clamp-1">
                      {p.tagline}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-display text-lg font-extrabold text-[#c8102e]">
                        {formatPrice(p.price)}
                      </span>
                      {p.originalPrice && (
                        <span className="text-xs text-[#9ca3af] line-through">
                          {formatPrice(p.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="mt-auto pt-3">
                      <AddToCartButton slug={p.slug} size="sm" fullWidth />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="py-10 text-center text-sm text-[#6b7280]">
                No products match your filters. Try clearing them.
              </p>
            )}
          </div>
        </div>
      </div>

      <ImagePreviewModal
        isOpen={previewIndex !== null}
        onClose={() => setPreviewIndex(null)}
        images={filtered.map((p) => ({
          src: p.image,
          title: p.name,
          category: p.categoryLabel,
        }))}
        initialIndex={previewIndex ?? 0}
      />
    </section>
  );
}
