"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Monogram } from "@/components/brand/Monogram";
import { useBag } from "@/lib/bag/BagProvider";
import { useSearch } from "@/components/shell/SearchProvider";
import { useStylist } from "@/components/stylist/StylistProvider";
import { useSoundscape } from "@/components/shell/SoundscapeProvider";
import { useEscape, useFocusTrap, useLockScroll } from "@/lib/ui/overlay";
import {
  SlidersHorizontal, X, Search, ShoppingBag, Sparkles, Volume2, VolumeX,
  Sun, Moon, House, Shirt, Users, Ruler, UserRound, Truck, ShieldCheck,
  ArrowUpRight, Menu, CircleHelp, Accessibility, ScanEye,
} from "lucide-react";

const destinations = [
  { href: "/", label: "The House", note: "Return to the flagship", Icon: House },
  { href: "/collection", label: "Collection 001", note: "The Foundations", Icon: Shirt },
  { href: "/men", label: "Menswear", note: "The men's collection", Icon: Users },
  { href: "/boys", label: "Boys", note: "The boys' collection", Icon: Users },
  { href: "/trial-room", label: "Trial room", note: "Fit and size guidance", Icon: Ruler },
  { href: "/about", label: "Our standard", note: "The NERO NOREN philosophy", Icon: Sparkles },
];

const services = [
  { href: "/account", label: "Your account", Icon: UserRound },
  { href: "/delivery", label: "Delivery & returns", Icon: Truck },
  { href: "/sizing", label: "Size guide", Icon: Ruler },
  { href: "/care", label: "Garment care", Icon: ShieldCheck },
  { href: "/contact", label: "Contact the house", Icon: CircleHelp },
];

export function FloatingPanel() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const { count, openBag } = useBag();
  const { open: openSearch } = useSearch();
  const { open: openStylist } = useStylist();
  const sound = useSoundscape();
  const ref = useFocusTrap<HTMLDivElement>(open);

  useEscape(open, () => setOpen(false));
  useLockScroll(open);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "c") {
        event.preventDefault();
        setOpen(value => !value);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.nnMotion = reducedMotion ? "reduced" : "full";
    return () => { delete document.documentElement.dataset.nnMotion; };
  }, [reducedMotion]);
  useEffect(() => {
    document.documentElement.style.setProperty("--nn-ambient-brightness", String(brightness / 100));
    return () => document.documentElement.style.removeProperty("--nn-ambient-brightness");
  }, [brightness]);

  const action = (fn: () => void) => { setOpen(false); fn(); };

  return (
    <>
      <div className="dock" data-open={open || undefined}>
        <div className="dock__bar nn-control-trigger">
          <span className="nn-control-trigger__brand"><Monogram size={17}/></span>
          <button type="button" className="dock__btn" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="nn-panel" aria-label={open ? "Close Control Centre" : "Open Control Centre"}>
            {open ? <X size={19}/> : <SlidersHorizontal size={19}/>}
            <span className="dock__label">Control</span>
          </button>
          <button type="button" className="dock__btn" onClick={openSearch} aria-label="Search the collection"><Search size={19}/><span className="dock__label">Search</span></button>
          <button type="button" className="dock__orb" onClick={openStylist} aria-label="Open NERO NOREN stylist"><span className="dock__orb-ring" aria-hidden/><Sparkles size={17}/></button>
          <button type="button" className="dock__btn" onClick={openBag} aria-label={`Open bag, ${count} items`}><span className="dock__bag"><ShoppingBag size={19}/>{count > 0 ? <span className="dock__count">{count}</span> : null}</span><span className="dock__label">Bag</span></button>
        </div>

        <section id="nn-panel" ref={ref} className="panel nn-control-panel" role="dialog" aria-modal={open} aria-label="NERO NOREN Control Centre" hidden={!open} tabIndex={-1}>
          <div className="panel__scroll">
            <header className="nn-control-head">
              <div><p className="nn-control-eyebrow">NERO NOREN · SYSTEM</p><h2>Control Centre</h2><p>Everything in the house, within reach.</p></div>
              <button type="button" className="nn-control-close" onClick={() => setOpen(false)} aria-label="Close Control Centre"><X size={18}/></button>
            </header>

            <div className="nn-control-quick">
              <button type="button" className="nn-control-tile" onClick={sound.toggle} aria-pressed={sound.playing}>
                <span className="nn-control-tile__icon">{sound.playing ? <Volume2/> : <VolumeX/>}</span><b>{sound.playing ? "Sound on" : "Sound off"}</b><small>{sound.playing ? sound.name : "Showroom ambience"}</small>
              </button>
              <button type="button" className="nn-control-tile" onClick={() => setReducedMotion(v => !v)} aria-pressed={reducedMotion}>
                <span className="nn-control-tile__icon"><Accessibility/></span><b>{reducedMotion ? "Reduced motion" : "Full motion"}</b><small>Motion preference</small>
              </button>
              <button type="button" className="nn-control-tile" onClick={() => action(openSearch)}>
                <span className="nn-control-tile__icon"><Search/></span><b>Search</b><small>Find a piece or room</small>
              </button>
              <button type="button" className="nn-control-tile" onClick={() => action(openStylist)}>
                <span className="nn-control-tile__icon"><Sparkles/></span><b>House stylist</b><small>Personal styling assistant</small>
              </button>
            </div>

            <div className="nn-control-brightness">
              <div className="nn-control-section-title"><span>Room light</span><span>{brightness}%</span></div>
              <div className="nn-control-slider"><Sun size={17}/><input aria-label="Adjust page brightness" type="range" min="65" max="115" value={brightness} onChange={e => setBrightness(Number(e.target.value))}/><Moon size={17}/></div>
            </div>

            <div className="nn-control-columns">
              <section><h3 className="nn-control-section-title">Navigate the house</h3><ul className="nn-control-links">{destinations.map(({href,label,note,Icon}) => <li key={href}><Link href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}><Icon size={17}/><span><b>{label}</b><small>{note}</small></span><ArrowUpRight size={14}/></Link></li>)}</ul></section>
              <section><h3 className="nn-control-section-title">Your space</h3><ul className="nn-control-links">{services.map(({href,label,Icon}) => <li key={href}><Link href={href} onClick={() => setOpen(false)}><Icon size={17}/><span><b>{label}</b></span><ArrowUpRight size={14}/></Link></li>)}</ul><button type="button" className="nn-control-bag" onClick={() => action(openBag)}><ShoppingBag size={17}/><span><b>Your bag</b><small>{count} {count === 1 ? "piece" : "pieces"} selected</small></span><ArrowUpRight size={14}/></button></section>
            </div>
            <footer className="nn-control-foot"><span>THE HOUSE IS YOURS TO EXPLORE</span><span>NN · 001</span></footer>
          </div>
        </section>
      </div>
      {brightness !== 100 ? <div className="nn-ambient-overlay" style={{opacity: Math.max(0, (100 - brightness) / 100)}} aria-hidden/> : null}
      {open ? <button type="button" className="dock__scrim" aria-label="Close Control Centre" onClick={() => setOpen(false)}/> : null}
    </>
  );
}
