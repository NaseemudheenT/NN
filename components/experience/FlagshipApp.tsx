"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { useBag } from "@/lib/bag/BagProvider";
import type { Product } from "@/lib/catalog/types";

const rooms = [
  {
    id: "arrival",
    label: "The arrival",
    index: "01",
    eyebrow: "NERO NOREN · THE FLAGSHIP HOUSE",
    title: "A different way\nto experience style.",
    copy: "A considered world of modern menswear. Enter the house, move through its rooms, and discover the pieces that stay with you.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90",
    action: "Enter the house",
  },
  {
    id: "reception",
    label: "Reception",
    index: "02",
    eyebrow: "THE HOUSE · RECEPTION",
    title: "Welcome to\na quieter space.",
    copy: "Warm stone, natural textures and a little room to slow down. Your visit begins here.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90",
    action: "Explore the house",
  },
  {
    id: "shirts",
    label: "Shirting room",
    index: "03",
    eyebrow: "ROOM 01 · SHIRTING",
    title: "The everyday,\nconsidered.",
    copy: "Oxford, poplin and fine stripes. Essential shirts, shaped by fabric, proportion and the details you notice over time.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=2400&q=90",
    action: "Discover the shirts",
  },
  {
    id: "trousers",
    label: "Trouser room",
    index: "04",
    eyebrow: "ROOM 02 · TROUSER ROOM",
    title: "A better\nfoundation.",
    copy: "Clean lines and thoughtful proportions. Pieces designed to work naturally with the rest of your wardrobe.",
    image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=2400&q=90",
    action: "Discover the trousers",
  },
  {
    id: "boys",
    label: "Boys collection",
    index: "05",
    eyebrow: "ROOM 03 · MEN & BOYS",
    title: "Made for what\ncomes next.",
    copy: "A considered start for the next generation. The same attention to detail, made for growing days.",
    image: "https://images.unsplash.com/photo-1519238263530-99a5a2b6f7e4?auto=format&fit=crop&w=2400&q=90",
    action: "Explore boys",
  },
  {
    id: "fitting",
    label: "Fitting room",
    index: "06",
    eyebrow: "THE HOUSE · PRIVATE FITTING",
    title: "Find your\nown measure.",
    copy: "Explore fit notes, measurements and size guidance. Take your time and choose with confidence.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90",
    action: "Enter the fitting room",
  },
];

const editorialImages = [
  "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1000&q=85",
];

const money = (minor: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(minor / 100);

function Walkthrough({ onRoom }: { onRoom: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const opacity0 = useTransform(scrollYProgress, [0, .08, .17], [1, 1, 0]);
  const opacity1 = useTransform(scrollYProgress, [.08, .17, .32, .38], [0, 1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [.25, .34, .49, .55], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [.42, .51, .66, .72], [0, 1, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [.59, .68, .83, .89], [0, 1, 1, 0]);
  const opacity5 = useTransform(scrollYProgress, [.76, .85, 1], [0, 1, 1]);
  const ranges = [opacity0, opacity1, opacity2, opacity3, opacity4, opacity5];
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(rooms.length - 1, Math.floor(value * rooms.length)));
  });
  const jump = (index: number) => {
    if (!ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY + window.innerHeight * index;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section className="nn-journey" ref={ref} id="journey" aria-label="Walk through the NERO NOREN house">
      <div className="nn-journey__stage">
        {rooms.map((room, index) => (
          <motion.div
            className="nn-journey__scene"
            key={room.id}
            style={{ opacity: ranges[index], backgroundImage: "url(" + room.image + ")" }}
            aria-hidden="true"
          />
        ))}
        <div className="nn-journey__veil" />
        <div className="nn-journey__frame">
          <div className="nn-journey__meta"><span>NERO NOREN</span><span>THE FLAGSHIP HOUSE · 001</span></div>
          <AnimatePresence mode="wait">
            <motion.div className="nn-journey__copy" key={rooms[active].id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>
              <p className="nn-eyebrow">{rooms[active].eyebrow}</p>
              <h2>{rooms[active].title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
              <p className="nn-journey__description">{rooms[active].copy}</p>
              <button className="nn-glass-action" onClick={() => onRoom(rooms[active].id)}>
                {rooms[active].action}<ArrowUpRight size={16} />
              </button>
            </motion.div>
          </AnimatePresence>
          <nav className="nn-journey__rail" aria-label="Showroom rooms">
            {rooms.map((room, index) => (
              <button key={room.id} className={active === index ? "is-active" : ""} onClick={() => jump(index)} aria-current={active === index ? "step" : undefined}>
                <span>{room.index}</span><b>{room.label}</b>
              </button>
            ))}
          </nav>
          <div className="nn-journey__footer">
            <span>SCROLL TO MOVE THROUGH THE HOUSE</span>
            <span>{String(active + 1).padStart(2, "0")} / 06</span>
            <div className="nn-journey__progress"><i style={{ width: ((active + 1) / rooms.length) * 100 + "%" }} /></div>
          </div>
        </div>
      </div>
      <div className="nn-journey__steps">{rooms.map((room) => <div key={room.id} aria-hidden="true" />)}</div>
    </section>
  );
}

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

      <Walkthrough onRoom={handleRoom} />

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
