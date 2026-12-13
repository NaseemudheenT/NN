"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu as MenuIcon, X, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { FashionScrollFilms } from "@/components/flagship/FashionScrollFilms";

const journey = [
  { id: "arrival", number: "00", label: "Arrival", eyebrow: "THE HOUSE · ARRIVAL", title: "A quieter kind\nof arrival.", copy: "Welcome to NERO NOREN. A considered world of modern menswear, shaped around the pieces you return to.", action: "Enter the house", href: "#walkthrough", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=92", position: "center 52%" },
  { id: "hall", number: "01", label: "The Hall", eyebrow: "THE HOUSE · RECEPTION", title: "Space to\nslow down.", copy: "Warm stone, natural light and room to discover. Begin with the collection that makes everyday dressing feel considered.", action: "Explore the collections", href: "#collections", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90", position: "center 48%" },
  { id: "shirts", number: "02", label: "Shirting", eyebrow: "ROOM 01 · SHIRTING", title: "The art of\nthe everyday.", copy: "Oxford, poplin and considered stripes. Essential shirts with the right balance of structure and ease.", action: "Shop shirts", href: "/collection?category=shirts", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=2400&q=90", position: "center 40%" },
  { id: "trousers", number: "03", label: "Trousers", eyebrow: "ROOM 02 · TROUSER ROOM", title: "A better\nfoundation.", copy: "Clean lines, thoughtful proportions and colours designed to work with the rest of your wardrobe.", action: "Shop trousers", href: "/collection?category=trousers", image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=2400&q=90", position: "center 45%" },
  { id: "boys", number: "04", label: "Boys", eyebrow: "ROOM 03 · BOYS", title: "Good taste\nhas no age.", copy: "A considered start for the next generation. The same attention to detail, made for growing days.", action: "Discover boys", href: "/collection?category=boys", image: "https://images.unsplash.com/photo-1519238263530-99a5a2b6f7e4?auto=format&fit=crop&w=2400&q=90", position: "center 42%" },
  { id: "fitting", number: "05", label: "Fitting", eyebrow: "THE HOUSE · FITTING ROOM", title: "Find the\nright fit.", copy: "Take your time. Explore fit notes, measurements and size guidance before making a piece your own.", action: "Enter the trial room", href: "/trial-room", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90", position: "center 48%" },
  { id: "billing", number: "06", label: "Private checkout", eyebrow: "THE HOUSE · PRIVATE CHECKOUT", title: "A considered\nfinal detail.", copy: "Your selected pieces, a clear order summary and a secure checkout. No rush, no surprises.", action: "View your bag", href: "/bag", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90", position: "center 60%" },
];

function Walkthrough() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p0 = useTransform(scrollYProgress, [0, .08, .14], [1, 1, 0]);
  const p1 = useTransform(scrollYProgress, [.08, .14, .26, .32], [0, 1, 1, 0]);
  const p2 = useTransform(scrollYProgress, [.26, .32, .44, .5], [0, 1, 1, 0]);
  const p3 = useTransform(scrollYProgress, [.44, .5, .62, .68], [0, 1, 1, 0]);
  const p4 = useTransform(scrollYProgress, [.62, .68, .8, .86], [0, 1, 1, 0]);
  const p5 = useTransform(scrollYProgress, [.8, .86, .94, .97], [0, 1, 1, 0]);
  const p6 = useTransform(scrollYProgress, [.94, .97, 1], [0, 1, 1]);
  const opacities = [p0, p1, p2, p3, p4, p5, p6];
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const index = v < .14 ? 0 : v < .32 ? 1 : v < .5 ? 2 : v < .68 ? 3 : v < .86 ? 4 : v < .97 ? 5 : 6;
    setActive(index);
  });
  const goTo = (index: number) => {
    if (!ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY + window.innerHeight * index;
    window.scrollTo({ top, behavior: "smooth" });
  };
  return (
    <div className="nn-walk" id="walkthrough" ref={ref}>
      <div className="nn-walk__stage">
        {journey.map((scene, i) => (
          <motion.div key={scene.id} className="nn-walk__image" style={{ opacity: opacities[i], backgroundImage: "url('" + scene.image + "')", backgroundPosition: scene.position }} />
        ))}
        <div className="nn-walk__shade" />
        <div className="nn-walk__top"><span>NERO NOREN</span><span>THE FLAGSHIP HOUSE · 001</span></div>
        <div className="nn-walk__copy" key={journey[active].id}>
          <motion.p className="nn-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>{journey[active].eyebrow}</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .06 }}>{journey[active].title.split("\n").map((line) => <span key={line}>{line}</span>)}</motion.h2>
          <motion.p className="nn-walk__description" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .14 }}>{journey[active].copy}</motion.p>
          <motion.div className="nn-glass-cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .22 }}><Link href={journey[active].href}>{journey[active].action}<ArrowUpRight size={15}/></Link></motion.div>
        </div>
        <nav className="nn-room-rail" aria-label="Jump to showroom room"><span className="nn-room-rail__label">THE HOUSE</span>{journey.map((scene, i) => <button key={scene.id} type="button" className={active === i ? "is-active" : ""} onClick={() => goTo(i)} aria-label={"Go to " + scene.label} aria-current={active === i ? "step" : undefined}><span>{scene.number}</span><b>{scene.label}</b></button>)}</nav>
        <div className="nn-walk__bottom"><span>SCROLL TO MOVE THROUGH THE HOUSE</span><span>0{active + 1} / 07</span><div className="nn-walk__progress"><i style={{ width: ((active + 1) / 7 * 100) + "%" }} /></div></div>
      </div>
      <div className="nn-walk__steps" aria-label="Showroom journey">
        {journey.map((scene) => <div className="nn-walk__step" key={scene.id} aria-label={scene.eyebrow} />)}
      </div>
    </div>
  );
}

export function FlagshipExperience({ products }: { products: Product[] }) {
  const [menu, setMenu] = useState(false);
  const featured = useMemo(() => products.slice(0, 4), [products]);
  return (
    <div className="nn-flagship" id="top">
      <header className="nn-header">
        <Link className="nn-wordmark" href="/" aria-label="NERO NOREN home">NERO <span>NOREN</span></Link>
        <nav className={menu ? "nn-nav is-open" : "nn-nav"} aria-label="Main navigation">
          <a href="#collections" onClick={() => setMenu(false)}>Collections</a><a href="#house" onClick={() => setMenu(false)}>The House</a><a href="#standard" onClick={() => setMenu(false)}>Our Standard</a>
        </nav>
        <div className="nn-header__actions"><Link href="/account">Account</Link><Link href="/bag"><ShoppingBag size={14}/> Bag</Link><button onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X size={18}/> : <MenuIcon size={18}/>}</button></div>
      </header>

      <section className="nn-opening">
        <div className="nn-opening__image" />
        <div className="nn-opening__veil" />
        <div className="nn-opening__copy"><p className="nn-kicker">NERO NOREN · COLLECTION 001</p><h1>Timeless style.<br/><em>Made personal.</em></h1><p>A considered wardrobe for the way you live.<br/>Discover the pieces that stay with you.</p><a href="#walkthrough" className="nn-opening__enter">Begin your visit <ArrowDown size={14}/></a><div className="nn-opening__stamp"><Sparkles size={13}/><span>THE NEW HOUSE<br/><b>EST. 2026</b></span></div></div>
        <div className="nn-opening__foot"><span>THE FOUNDATIONS</span><span>MEN · BOYS</span><span>MADE TO REMAIN</span></div>
      </section>

      <Walkthrough />
      <FashionScrollFilms />

      <section className="nn-collections" id="collections">
        <div className="nn-section-heading"><div><p className="nn-kicker">DISCOVER THE HOUSE</p><h2>Choose your <em>room.</em></h2></div><p>Move directly to what you came for.<br/>The house is yours to explore.</p></div>
        <div className="nn-collection-grid">
          <Link className="nn-collection-tile nn-tile--foundations" href="/collection"><span>COLLECTION 001</span><div><strong>The Foundations</strong><small>Eight considered essentials</small></div><i>↗</i></Link>
          <Link className="nn-collection-tile nn-tile--shirts" href="/collection?category=shirts"><span>ROOM 01</span><div><strong>Shirting</strong><small>Oxford · Poplin · Stripe</small></div><i>↗</i></Link>
          <Link className="nn-collection-tile nn-tile--trousers" href="/collection?category=trousers"><span>ROOM 02</span><div><strong>Trousers</strong><small>Tailored · Pleated</small></div><i>↗</i></Link>
          <Link className="nn-collection-tile nn-tile--boys" href="/collection?category=boys"><span>ROOM 03</span><div><strong>Boys</strong><small>A considered beginning</small></div><i>↗</i></Link>
        </div>
      </section>

      <section className="nn-featured">
        <div className="nn-section-heading"><div><p className="nn-kicker">COLLECTION 001 · THE FOUNDATIONS</p><h2>Pieces worth <em>keeping.</em></h2></div><Link className="nn-underlink" href="/collection">View all pieces ↗</Link></div>
        {featured.length ? <div className="nn-featured__grid">{featured.map((product) => <div key={product.handle}><ProductCard product={product} sizes="(max-width: 760px) 50vw, 24vw" /></div>)}</div> : <p>Our first collection is being prepared.</p>}
      </section>

      <section className="nn-standard" id="standard">
        <div className="nn-standard__image" />
        <div className="nn-standard__copy"><p className="nn-kicker">THE NERO NOREN STANDARD</p><h2>Not more.<br/><em>More meaningful.</em></h2><p>We believe the most meaningful wardrobe is not the largest. It is the one where every piece earns its place — through thoughtful proportion, enduring materials and the confidence of simplicity.</p><Link href="/about" className="nn-glass-cta nn-glass-cta--dark">Discover our philosophy <span>↗</span></Link></div>
      </section>

      <footer className="nn-footer" id="house"><div className="nn-footer__top"><Link className="nn-wordmark" href="/">NERO <span>NOREN</span></Link><p>MORE THAN CLOTHING. A LIFESTYLE.</p><a href="#top">BACK TO TOP ↑</a></div><div className="nn-footer__links"><Link href="/contact">Contact</Link><Link href="/delivery">Delivery & returns</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div><small>© {new Date().getFullYear()} NERO NOREN. ALL RIGHTS RESERVED.</small></footer>
    </div>
  );
}
