"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronRight, Command, Minus, Plus, Search, Settings2, Shirt, ShoppingBag, Sparkles, Sun, X } from "lucide-react";
import { useBag } from "@/lib/bag/BagProvider";
import type { Product } from "@/lib/catalog/types";
import { useSoundscape } from "@/components/shell/SoundscapeProvider";

const money = (minor: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(minor / 100);

export function ExperienceChrome({ catalogue }: { catalogue: Product[] }) {
  const { lines, count, setQuantity, remove } = useBag();
  const [centreOpen, setCentreOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [quiet, setQuiet] = useState(false);
  const [roomTone, setRoomTone] = useState(true);
  const [brightness, setBrightness] = useState(100);
  const [activeRoom, setActiveRoom] = useState("The arrival");
  const soundscape = useSoundscape();
  const pathname = usePathname();

  useEffect(() => {
    const onRoomChange = (event: Event) => {
      const detail = (event as CustomEvent<{ name?: string }>).detail;
      if (detail?.name) setActiveRoom(detail.name);
    };
    window.addEventListener("nn:room-change", onRoomChange);
    return () => window.removeEventListener("nn:room-change", onRoomChange);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--nn-showroom-brightness", String(brightness / 100));
  }, [brightness]);

  const bagRows = useMemo(() => lines.map((line) => ({
    line,
    product: catalogue.find((item) => item.handle === line.handle),
  })).filter((row) => row.product), [lines, catalogue]);
  const subtotal = bagRows.reduce((total, row) => total + (row.product?.priceMinor ?? 0) * row.line.quantity, 0);
  const results = catalogue.filter((product) => (product.title + " " + product.colour).toLowerCase().includes(search.toLowerCase())).slice(0, 5);

  return (
    <>
      <header className="nn-global-nav">
        <Link href="/" className="nn-global-brand" aria-label="NERO NOREN home"><span className="nn-global-monogram">NN</span><span>NERO NOREN<small>MEN & BOYS</small></span></Link>
        <nav aria-label="Main navigation"><Link href="/collection">Collection</Link><Link href="/men">Men</Link><Link href="/boys">Boys</Link><Link href="/atelier">Atelier</Link></nav>
        <div className="nn-global-actions">
          <button onClick={() => setCentreOpen(true)} aria-label="Open house control centre"><Command size={17} /></button>
          <button onClick={() => setBagOpen(true)} aria-label={"Open bag, " + count + " items"}><ShoppingBag size={17} /><span>{count}</span></button>
        </div>
      </header>

      <button className="nn-centre-trigger" onClick={() => setCentreOpen(true)} aria-label="Open control centre">
        <span className="nn-centre-trigger__mark">NN</span><span className="nn-centre-trigger__label">HOUSE<br />CONTROL</span><ChevronRight size={13} />
      </button>

      <AnimatePresence>
        {centreOpen && (
          <motion.div className="nn-panel-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setCentreOpen(false); }}>
            <motion.aside className="nn-control-centre" initial={{ x: -420 }} animate={{ x: 0 }} exit={{ x: -420 }} transition={{ type: "spring", damping: 30, stiffness: 260 }} aria-label="NERO NOREN control centre">
              <div className="nn-control-centre__head"><div><p className="nn-eyebrow">NERO NOREN</p><h2>House control</h2></div><button className="nn-icon-button" onClick={() => setCentreOpen(false)} aria-label="Close control centre"><X size={18} /></button></div>
              <div className="nn-control-island"><span className="nn-control-island__dot" /><span><b>{pathname === "/" ? "LIVE · SHOWROOM" : "THE HOUSE IS OPEN"}</b><small>{pathname === "/" ? activeRoom + " · Collection 001" : "Collection 001 · The Foundations"}</small></span><span className="nn-control-island__nn">NN</span></div>
              <div className="nn-control-centre__section"><p className="nn-eyebrow">DISCOVER</p><div className="nn-control-links"><Link href="/" onClick={() => setCentreOpen(false)}><Command size={17} /><span>Showroom<small>Enter the flagship house</small></span><ArrowUpRight size={15} /></Link><Link href="/collection" onClick={() => setCentreOpen(false)}><Shirt size={17} /><span>Collection<small>Explore the foundations</small></span><ArrowUpRight size={15} /></Link><Link href="/boys" onClick={() => setCentreOpen(false)}><Sparkles size={17} /><span>Boys<small>Discover the boys' collection</small></span><ArrowUpRight size={15} /></Link><Link href="/trial-room" onClick={() => setCentreOpen(false)}><Settings2 size={17} /><span>Fitting room<small>Find your measure</small></span><ArrowUpRight size={15} /></Link><Link href="/atelier" onClick={() => setCentreOpen(false)}><ArrowUpRight size={17} /><span>The atelier<small>Our approach and services</small></span><ArrowUpRight size={15} /></Link></div></div>
              <div className="nn-control-centre__section"><p className="nn-eyebrow">QUICK FIND</p><label className="nn-control-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" /><kbd>⌘ K</kbd></label>{search && <div className="nn-control-results">{results.length ? results.map((product) => <Link key={product.handle} href={"/product/" + product.handle} onClick={() => setCentreOpen(false)}><span>{product.name}</span><small>{product.colour}</small><ArrowUpRight size={14} /></Link>) : <p>No matching pieces.</p>}</div>}</div>
              <div className="nn-control-centre__section"><p className="nn-eyebrow">ATMOSPHERE</p><div className="nn-control-toggle"><span><b>Quiet interface</b><small>Reduce decorative motion</small></span><button aria-pressed={quiet} className={quiet ? "is-on" : ""} onClick={() => { setQuiet(!quiet); document.documentElement.dataset.quiet = String(!quiet); }}><i /></button></div><div className="nn-control-toggle"><span><b>Room atmosphere</b><small>Allow ambient transitions</small></span><button aria-pressed={roomTone} className={roomTone ? "is-on" : ""} onClick={() => { setRoomTone(!roomTone); document.documentElement.dataset.roomTone = String(!roomTone); }}><i /></button><div className="nn-control-toggle"><span><b>Showroom sound</b><small>{soundscape.playing ? soundscape.name : soundscape.supported ? "Ambient sound is off" : "Audio is unavailable"}</small></span><button disabled={!soundscape.supported} aria-pressed={soundscape.playing} className={soundscape.playing ? "is-on" : ""} onClick={soundscape.toggle}><i /></button></div><label className="nn-control-brightness"><span><Sun size={14} /> Showroom brightness <output>{brightness}%</output></span><input type="range" min="65" max="120" value={brightness} onChange={(event) => setBrightness(Number(event.target.value))} /></label>
              </div></div>
              <div className="nn-control-centre__bottom"><span>CRAFTED FOR WHAT COMES NEXT</span><span>VER. 001</span></div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {bagOpen && (
          <motion.div className="nn-panel-scrim nn-panel-scrim--right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setBagOpen(false); }}>
            <motion.aside className="nn-bag-panel" initial={{ x: 420 }} animate={{ x: 0 }} exit={{ x: 420 }} transition={{ type: "spring", damping: 30, stiffness: 260 }} aria-label="Your shopping bag">
              <div className="nn-bag-panel__head"><div><p className="nn-eyebrow">YOUR SELECTION</p><h2>Your bag <span>({count})</span></h2></div><button className="nn-icon-button" onClick={() => setBagOpen(false)} aria-label="Close bag"><X size={18} /></button></div>
              <div className="nn-bag-panel__items">
                {bagRows.length ? bagRows.map(({ line, product }) => product && <article className="nn-bag-row" key={line.handle + line.size}><div className="nn-bag-row__swatch" style={{ background: product.hex }} /><div className="nn-bag-row__info"><b>{product.name}</b><span>{product.colour} · Size {line.size}</span><small>{money(product.priceMinor)}</small><div className="nn-bag-row__quantity"><button onClick={() => setQuantity(line.handle, line.size, line.quantity - 1)} aria-label="Decrease quantity"><Minus size={12} /></button><span>{line.quantity}</span><button onClick={() => setQuantity(line.handle, line.size, line.quantity + 1)} aria-label="Increase quantity"><Plus size={12} /></button><button className="nn-bag-remove" onClick={() => remove(line.handle, line.size)}>Remove</button></div></div></article>) : <div className="nn-bag-empty"><ShoppingBag size={30} /><h3>Your bag is waiting.</h3><p>Explore the collection and add a piece that feels right.</p><button className="nn-primary-action" onClick={() => setBagOpen(false)}>Explore collection <ArrowUpRight size={15} /></button></div>}
              </div>
              {bagRows.length > 0 && <div className="nn-bag-panel__foot"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><p>Shipping and taxes are calculated at checkout.</p><Link href="/checkout" className="nn-primary-action" onClick={() => setBagOpen(false)}>Continue to checkout <ArrowUpRight size={15} /></Link></div>}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
