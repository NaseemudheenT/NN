"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { useBag } from "@/lib/bag/BagProvider";
import type { Product } from "@/lib/catalog/types";
const NNSpatialShowroom = dynamic(
  () => import("@/components/showroom/NNSpatialShowroom").then((module) => module.NNSpatialShowroom),
  { ssr: false, loading: () => <div className="nn-spatial-loading"><span>NN</span><p>Preparing the flagship house…</p></div> },
);

const editorialImages = [
  "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1000&q=85",
];

const money = (minor: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(minor / 100);

function ProductDetail({ product, onClose }: { product: Product; onClose: () => void }) {
  const [size, setSize] = useState(product.variants.find((v) => v.available)?.size ?? product.variants[0]?.size ?? "M");
  const [added, setAdded] = useState(false);
  const { add } = useBag();
  const variant = product.variants.find((v) => v.size === size);
  return (
    <motion.div className="nn-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.section className="nn-product-modal" role="dialog" aria-modal="true" aria-label={product.title} initial={{ y: 30, opacity: 0, scale: .985 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: .35 }}>
        <button className="nn-icon-button nn-product-modal__close" onClick={onClose} aria-label="Close product details"><X size={18} /></button>
        <div className="nn-product-modal__image" style={{ backgroundImage: "url(" + (product.images[0]?.url || editorialImages[product.type === "shirt" ? 0 : 3]) + ")" }}>
          <span className="nn-image-note">COLLECTION 001 · THE FOUNDATIONS</span>
        </div>
        <div className="nn-product-modal__details">
          <p className="nn-eyebrow">NERO NOREN · {product.type.toUpperCase()}</p>
          <h2>{product.name}</h2>
          <p className="nn-product-modal__colour">{product.colour}</p>
          <p className="nn-product-modal__price">{money(product.priceMinor)}</p>
          <p className="nn-product-modal__description">{product.description}</p>
          <div className="nn-size-label"><span>SELECT SIZE</span><Link href="/sizing">Size guide <ArrowUpRight size={13} /></Link></div>
          <div className="nn-size-options">
            {product.variants.map((item) => <button key={item.id} disabled={!item.available} className={size === item.size ? "is-selected" : ""} onClick={() => { setSize(item.size); setAdded(false); }}>{item.size}</button>)}
          </div>
          <button className="nn-primary-action" disabled={!variant?.available} onClick={() => { add({ handle: product.handle, size, quantity: 1, variantId: variant?.id }, product.title); setAdded(true); }}>
            {added ? <><Check size={16} /> Added to your bag</> : <>Add to bag <ArrowRight size={16} /></>}
          </button>
          <p className="nn-product-modal__fine">Thoughtfully selected materials. Considered fit. Made to be worn often.</p>
        </div>
      </motion.section>
    </motion.div>
  );
}

export function FlagshipApp({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [filter, setFilter] = useState<"all" | "shirt" | "trouser">("all");
  const featured = useMemo(() => products.filter((product) => filter === "all" || product.type === filter), [products, filter]);
  const handleRoom = (id: string) => {
    if (id === "fitting") window.location.href = "/trial-room";
    else if (id === "shirts") document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    else if (id === "trousers") { setFilter("trouser"); document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" }); }
    else if (id === "boys") window.location.href = "/boys";
    else document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="nn-app">
      <section className="nn-hero" id="top">
        <div className="nn-hero__image" />
        <div className="nn-hero__shade" />
        <div className="nn-hero__copy">
          <p className="nn-eyebrow">NERO NOREN · MEN & BOYS</p>
          <h1>Timeless style.<br /><em>Made personal.</em></h1>
          <p>A considered wardrobe for the way you live.<br />Discover the pieces that stay with you.</p>
          <a href="#journey" className="nn-hero__enter">Begin your visit <ArrowDown size={15} /></a>
        </div>
        <div className="nn-hero__bottom"><span>COLLECTION 001 — THE FOUNDATIONS</span><span>CRAFTED FOR WHAT COMES NEXT</span><span>SCROLL TO EXPLORE</span></div>
      </section>

      <NNSpatialShowroom products={products} onProductSelect={setSelected} onRoom={handleRoom} />

      <section className="nn-collection" id="collection">
        <div className="nn-section-heading">
          <div><p className="nn-eyebrow">COLLECTION 001 · THE FOUNDATIONS</p><h2>Pieces to return to.</h2></div>
          <p>Quietly distinctive essentials, made to work together and to be worn often.</p>
        </div>
        <div className="nn-collection__filters" role="group" aria-label="Filter collection">
          {(["all", "shirt", "trouser"] as const).map((value) => <button key={value} className={filter === value ? "is-active" : ""} onClick={() => setFilter(value)}>{value === "all" ? "All pieces" : value === "shirt" ? "Shirting" : "Trousers"}</button>)}
          <Link href="/collection">View full collection <ArrowUpRight size={14} /></Link>
        </div>
        <div className="nn-product-grid">
          {featured.slice(0, 8).map((product, index) => (
            <button className="nn-product-card" key={product.handle} onClick={() => setSelected(product)}>
              <span className="nn-product-card__image" style={{ backgroundImage: "url(" + (product.images[0]?.url || editorialImages[index % editorialImages.length]) + ")" }}>
                <span className="nn-product-card__quick">View piece <ArrowUpRight size={13} /></span>
              </span>
              <span className="nn-product-card__meta"><span>{product.name}</span><span>{money(product.priceMinor)}</span></span>
              <span className="nn-product-card__colour">{product.colour} · {product.type === "shirt" ? "Shirting" : "Trousers"}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="nn-standard" id="standard">
        <div className="nn-standard__image" />
        <div className="nn-standard__copy">
          <p className="nn-eyebrow">THE NERO NOREN STANDARD</p>
          <h2>Better clothes.<br /><em>A calmer life.</em></h2>
          <p>We believe a wardrobe should make getting dressed feel simpler. Thoughtful fabrics, considered proportions and details that reward a closer look.</p>
          <Link href="/about" className="nn-text-link">Discover our approach <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="nn-atelier" id="atelier">
        <div className="nn-atelier__copy"><p className="nn-eyebrow">THE ATELIER</p><h2>Personal, by design.</h2><p>From fit guidance to considered recommendations, make each piece work in your own way.</p><Link href="/trial-room" className="nn-outline-action">Explore the fitting room <ArrowUpRight size={15} /></Link></div>
        <div className="nn-atelier__image" />
      </section>

      <footer className="nn-footer">
        <div className="nn-footer__top"><div><p className="nn-eyebrow">NERO NOREN · MEN & BOYS</p><h2>Timeless style<br />builds character.</h2></div><p>More than clothing.<br />A lifestyle.</p></div>
        <div className="nn-footer__links"><Link href="/collection">Collection</Link><Link href="/atelier">Atelier</Link><Link href="/about">Our story</Link><Link href="/delivery">Delivery & returns</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        <div className="nn-footer__base"><span>© {new Date().getFullYear()} NERO NOREN. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
      </footer>

      <AnimatePresence>{selected ? <ProductDetail product={selected} onClose={() => setSelected(null)} /> : null}</AnimatePresence>
    </div>
  );
}
