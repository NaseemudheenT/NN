"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

type FilmScene = {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  webm: string;
  mp4: string;
  poster: string;
  number: string;
};

const FILMS: FilmScene[] = [
  {
    id: "the-house-film",
    eyebrow: "NERO NOREN · THE HOUSE",
    title: "A quieter kind\nof arrival.",
    copy: "A considered world of modern menswear. Natural materials, thoughtful proportions and pieces made to become part of your everyday.",
    webm: "https://cdn.21st.dev/assets/mirror/4c/4c594a34f2035ac399de31da4c17607a0f8a8600cad555451525ded5bb3f8a5c.webm",
    mp4: "https://cdn.21st.dev/assets/mirror/01/017004afe0dc52afeb6159a3010f446361e896494c8637257e4e0d91092914ac.mp4",
    poster: "https://cdn.21st.dev/assets/mirror/5e/5e3468966ae011262943ae095525fd2c599d358d364644081cba993be3f6aaf1.webp",
    number: "01",
  },
  {
    id: "the-standard-film",
    eyebrow: "COLLECTION 001 · THE FOUNDATIONS",
    title: "Made to be\nkept.",
    copy: "The details are quiet. The fit is considered. Every piece earns its place through enduring materials, clean lines and the confidence of simplicity.",
    webm: "https://cdn.21st.dev/assets/mirror/b5/b53eca8efc99193bfbd09e482a9d86aa86b44ddffd5c1be467511364b1a11d9f.webm",
    mp4: "https://cdn.21st.dev/assets/mirror/b6/b6a771ced9b5a916301cafa6cef4ba34f59775ebbc70b42f268158c25a08512a.mp4",
    poster: "https://cdn.21st.dev/assets/mirror/d8/d8ed81c5636e431eb2c1417528f68ce48ee2688c45ece4b52814a6892a213060.webp",
    number: "02",
  },
];

function Film({ scene }: { scene: FilmScene }) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.08, 0.78, 0.94], [0, 1, 1, 0.9]);
  const copyY = useTransform(scrollYProgress, [0, 0.18], [26, 0]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const element = video.current;
    if (reduced || !element || !Number.isFinite(element.duration) || element.duration <= 0) return;
    const target = Math.min(element.duration - 0.08, Math.max(0, value * (element.duration - 0.08)));
    const frame = Math.round(target * 24) / 24;
    if (element.readyState >= 1 && Math.abs(element.currentTime - frame) > 0.035) {
      element.currentTime = frame;
    }
  });

  return (
    <section className="nn-film" id={scene.id} ref={section} aria-label={scene.eyebrow}>
      <div className="nn-film__stage">
        <video
          ref={video}
          className="nn-film__video"
          muted
          playsInline
          preload="metadata"
          poster={scene.poster}
          aria-hidden="true"
          onLoadedMetadata={(event) => {
            if (!reduced) event.currentTarget.currentTime = 0;
          }}
        >
          <source src={scene.webm} type="video/webm" />
          <source src={scene.mp4} type="video/mp4" />
        </video>
        <div className="nn-film__veil" />
        <motion.div className="nn-film__copy" style={{ opacity: copyOpacity, y: copyY }}>
          <p className="nn-kicker">{scene.eyebrow}</p>
          <h2>{scene.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
          <p className="nn-film__description">{scene.copy}</p>
          <Link className="nn-film__cta" href="/collection">
            Explore the collection <span aria-hidden="true">↗</span>
          </Link>
        </motion.div>
        <div className="nn-film__meta">
          <span>THE NERO NOREN EXPERIENCE</span>
          <span>{scene.number} / 02</span>
        </div>
        <div className="nn-film__progress" aria-hidden="true"><motion.i style={{ width: progressWidth }} /></div>
        <span className="nn-film__scroll">SCROLL TO MOVE THROUGH THE FILM</span>
      </div>
      <div className="nn-film__track" aria-hidden="true" />
    </section>
  );
}

export function FashionScrollFilms() {
  return (
    <div className="nn-films">
      {FILMS.map((scene) => <Film key={scene.id} scene={scene} />)}
    </div>
  );
}
