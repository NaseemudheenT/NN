"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/catalog/types";
import { formatMinor } from "@/lib/money";

const rooms = [
  { no: "01", name: "The Foundations", note: "The pieces that stay.", href: "/collections/the-foundations", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1800&q=88", tone: "stone" },
  { no: "02", name: "Shirting", note: "Considered in every detail.", href: "/collections/shirts", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1800&q=88", tone: "warm" },
  { no: "03", name: "The Trouser Room", note: "A better line. A better fit.", href: "/collections/trousers", image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1800&q=88", tone: "dark" },
  { no: "04", name: "Boys", note: "A considered start.", href: "/collections/boys", image: "https://images.unsplash.com/photo-1519238263530-99a5a2b6f7e4?auto=format&fit=crop&w=1800&q=88", tone: "light" },
];

export function FlagshipExperience({ products }: { products: Product[] }) {
  const [menu, setMenu] = useState(false);
  const featured = useMemo(() => products.slice(0, 4), [products]);
  return (
    <main className="flagship">
      <header className="flag-header">
        <a className="flag-wordmark" href="/" aria-label="Nero Noren home">NERO <span>NOREN</span></a>
        <nav className={menu ? "flag-nav is-open" : "flag-nav"} aria-label="Main navigation">
          <a href="#collections" onClick={() => setMenu(false)}>Collections</a>
          <a href="#house" onClick={() => setMenu(false)}>The House</a>
          <a href="#craft" onClick={() => setMenu(false)}>Our Standard</a>
        </nav>
        <div className="flag-actions"><a href="/account">Account</a><a className="flag-bag" href="/bag">Bag <span>↗</span></a><button className="flag-menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? "Close" : "Menu"}</button></div>
      </header>

      <section className="flag-hero" aria-label="Nero Noren flagship">
        <div className="flag-hero-image" />
        <div className="flag-hero-shade" />
        <div className="flag-hero-copy">
          <p className="flag-kicker">NERO NOREN · THE FLAGSHIP HOUSE</p>
          <h1>Dress with<br/><em>intention.</em></h1>
          <p className="flag-intro">A quieter approach to getting dressed.<br/>Made to be worn. Made to remain.</p>
          <a className="flag-cta" href="#collections">Enter the collection <span>↘</span></a>
        </div>
        <div className="flag-hero-foot"><span>COLLECTION 001 — THE FOUNDATIONS</span><span>EST. WITH INTENTION</span><span>SCROLL TO EXPLORE ↓</span></div>
        <div className="flag-vertical">TIMELESS STYLE BUILDS CHARACTER</div>
      </section>

      <section className="flag-intro-band" id="house">
        <p className="flag-kicker">A DIFFERENT KIND OF WARDROBE</p>
        <h2>Less, but <em>better.</em></h2>
        <p>We believe the most meaningful wardrobe is not the largest. It is the one where every piece earns its place — through thoughtful proportion, enduring materials and the confidence of simplicity.</p>
      </section>

      <section className="flag-collections" id="collections">
        <div className="flag-section-head"><div><p className="flag-kicker">WALK THROUGH THE HOUSE · 01—04</p><h2>Find your <em>room.</em></h2></div><p>Explore the collection at your own pace.<br/>Every room has something worth discovering.</p></div>
        <div className="flag-room-grid">
          {rooms.map((room) => <a className={"flag-room flag-room--" + room.tone} href={room.href} key={room.no} style={{ backgroundImage: "linear-gradient(180deg, transparent 35%, rgba(12,12,11,.72)), url('" + room.image + "')" }}>
            <span className="flag-room-no">{room.no} / COLLECTION</span><span className="flag-room-bottom"><span><strong>{room.name}</strong><small>{room.note}</small></span><i>↗</i></span>
          </a>)}
        </div>
      </section>

      <section className="flag-featured" id="craft">
        <div className="flag-section-head"><div><p className="flag-kicker">SELECTED PIECES · COLLECTION 001</p><h2>Considered <em>essentials.</em></h2></div><a className="flag-text-link" href="/collections/the-foundations">View the collection ↗</a></div>
        {featured.length ? <div className="flag-product-grid">{featured.map((p) => <a className="flag-product" href={"/products/" + p.handle} key={p.handle}>
          <div className="flag-product-image">{p.images?.[0]?.url ? <img src={p.images[0].url} alt={p.images[0].alt || p.title}/> : <div className="flag-product-placeholder" style={{background: p.hex || "#d7d0c5"}}/>}<span>DISCOVER PIECE ↗</span></div>
          <div className="flag-product-meta"><div><strong>{p.name}</strong><small>{p.colour} · {p.fabric}</small></div><b>{formatMinor(p.priceMinor, p.currency)}</b></div>
        </a>)}</div> : <p className="flag-empty">The first collection is being prepared.</p>}
      </section>

      <section className="flag-manifesto">
        <div className="flag-manifesto-image" />
        <div className="flag-manifesto-copy"><p className="flag-kicker">THE NERO NOREN STANDARD</p><h2>Not more.<br/><em>More meaningful.</em></h2><p>Clothing is part of how we move through the world. We make considered pieces for everyday life — with care for the cut, the cloth and the person wearing them.</p><a className="flag-cta flag-cta--dark" href="/about">Discover our philosophy <span>↗</span></a></div>
      </section>

      <footer className="flag-footer"><a className="flag-wordmark" href="/">NERO <span>NOREN</span></a><p>MORE THAN CLOTHING. A LIFESTYLE.</p><div><a href="/contact">Contact</a><a href="/shipping">Delivery & returns</a><a href="/privacy">Privacy</a></div><small>© {new Date().getFullYear()} NERO NOREN. ALL RIGHTS RESERVED.</small></footer>
    </main>
  );
}
