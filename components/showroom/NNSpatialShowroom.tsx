"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html } from "@react-three/drei";
import { useScroll, type MotionValue } from "framer-motion";
import { ArrowUpRight, MoveUpRight, ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import type { Product } from "@/lib/catalog/types";

type Room = { id: RoomId; number: string; name: string; subtitle: string; description: string; action: string };

const ROOMS: Room[] = [
  { id: "arrival", number: "01", name: "The arrival", subtitle: "NERO NOREN · THE FLAGSHIP HOUSE", description: "A considered world of modern menswear. Step inside the house and discover the pieces that stay with you.", action: "Enter the house" },
  { id: "reception", number: "02", name: "Reception", subtitle: "THE HOUSE · RECEPTION", description: "Limestone, warm oak and a quieter place to begin. The house opens around you.", action: "Explore the house" },
  { id: "shirts", number: "03", name: "The shirting room", subtitle: "ROOM 01 · SHIRTING", description: "Oxford, poplin and fine stripes. Explore the foundations of a considered wardrobe.", action: "Explore shirts" },
  { id: "trousers", number: "04", name: "The trouser room", subtitle: "ROOM 02 · TROUSER ROOM", description: "Clean lines, thoughtful proportions and fabrics chosen to work together.", action: "Explore trousers" },
  { id: "atelier", number: "05", name: "The atelier", subtitle: "ROOM 03 · THE ATELIER", description: "A closer look at construction, material and the details that make a piece personal.", action: "Visit the atelier" },
  { id: "boys", number: "06", name: "The boys' room", subtitle: "ROOM 04 · MEN & BOYS", description: "A considered start for the next generation. The same attention to detail, made for growing days.", action: "Explore boys" },
  { id: "fitting", number: "07", name: "The fitting room", subtitle: "THE HOUSE · PRIVATE FITTING", description: "Find your measure with fit notes, size guidance and a little more room to decide.", action: "Enter fitting room" },
];

function phaseFromClock() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

function Arch({ position, scale = 1, color = "#bdb5a8" }: { position: [number, number, number]; scale?: number; color?: string }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[-1.15, 1.2, 0]} castShadow><boxGeometry args={[0.18, 2.4, 0.22]} /><meshStandardMaterial color={color} roughness={0.88} /></mesh>
      <mesh position={[1.15, 1.2, 0]} castShadow><boxGeometry args={[0.18, 2.4, 0.22]} /><meshStandardMaterial color={color} roughness={0.88} /></mesh>
      <mesh position={[0, 2.4, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[1.15, 0.1, 12, 48, Math.PI]} /><meshStandardMaterial color={color} roughness={0.8} /></mesh>
    </group>
  );
}

function Garment({ product, position, onSelect }: { product: Product; position: [number, number, number]; onSelect: (product: Product) => void }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    if (product.type === "shirt") {
      shape.moveTo(-0.42, 0.72); shape.lineTo(-0.78, 0.48); shape.lineTo(-0.98, -0.04);
      shape.lineTo(-0.68, -0.2); shape.lineTo(-0.55, 0.02); shape.lineTo(-0.5, -0.82);
      shape.lineTo(0.5, -0.82); shape.lineTo(0.55, 0.02); shape.lineTo(0.68, -0.2);
      shape.lineTo(0.98, -0.04); shape.lineTo(0.78, 0.48); shape.lineTo(0.42, 0.72);
      shape.lineTo(0.2, 0.5); shape.lineTo(-0.2, 0.5); shape.closePath();
    } else {
      shape.moveTo(-0.45, 0.7); shape.lineTo(0.45, 0.7); shape.lineTo(0.4, 0.1);
      shape.lineTo(0.26, -0.9); shape.lineTo(0.04, -0.9); shape.lineTo(0, -0.05);
      shape.lineTo(-0.04, -0.9); shape.lineTo(-0.26, -0.9); shape.lineTo(-0.4, 0.1); shape.closePath();
    }
    return new THREE.ExtrudeGeometry(shape, { depth: 0.055, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.025, bevelThickness: 0.025 });
  }, [product.type]);
  return (
    <group position={position}>
      <mesh position={[0, 1.05, 0]} castShadow><boxGeometry args={[0.06, 0.08, 0.06]} /><meshStandardMaterial color="#b99b68" metalness={0.78} roughness={0.28} /></mesh>
      <mesh position={[0, 0.94, 0]}><torusGeometry args={[0.36, 0.025, 8, 28, Math.PI]} /><meshStandardMaterial color="#b99b68" metalness={0.75} roughness={0.3} /></mesh>
      <mesh geometry={geometry} position={[0, 0.02, 0.04]} castShadow onClick={(event) => { event.stopPropagation(); onSelect(product); }}>
        <meshStandardMaterial color={product.hex || "#d6d0c5"} roughness={0.82} side={THREE.DoubleSide} />
      </mesh>
      <Html position={[0, -1.15, 0.1]} center distanceFactor={8} occlude>
        <button className="nn-3d-product-tag" onClick={(event) => { event.stopPropagation(); onSelect(product); }}>
          <span>{product.name}</span><small>{product.colour}</small><b>Inspect <ArrowUpRight size={11} /></b>
        </button>
      </Html>
    </group>
  );
}

function Rail({ products, position, onSelect }: { products: Product[]; position: [number, number, number]; onSelect: (product: Product) => void }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.35, 0]} castShadow><cylinderGeometry args={[0.035, 0.035, 5.4, 16]} /><meshStandardMaterial color="#b89b6a" metalness={0.82} roughness={0.25} /></mesh>
      {[-2.55, 2.55].map((x) => <mesh key={x} position={[x, 1.2, 0]} castShadow><cylinderGeometry args={[0.035, 0.045, 2.4, 12]} /><meshStandardMaterial color="#b89b6a" metalness={0.78} roughness={0.3} /></mesh>)}
      {products.slice(0, 4).map((product, index) => (
        <Garment key={product.handle} product={product} position={[-1.85 + index * 1.2, 0.98, 0.05]} onSelect={onSelect} />
      ))}
    </group>
  );
}

function Mannequin({ position, tone = "#e5dfd4" }: { position: [number, number, number]; tone?: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.15, 0]} castShadow><sphereGeometry args={[0.22, 24, 24]} /><meshStandardMaterial color={tone} roughness={0.8} /></mesh>
      <mesh position={[0, 1.38, 0]} castShadow><capsuleGeometry args={[0.34, 0.8, 5, 12]} /><meshStandardMaterial color={tone} roughness={0.86} /></mesh>
      <mesh position={[-0.42, 1.45, 0]} rotation={[0, 0, -0.16]}><capsuleGeometry args={[0.08, 0.72, 4, 8]} /><meshStandardMaterial color={tone} roughness={0.86} /></mesh>
      <mesh position={[0.42, 1.45, 0]} rotation={[0, 0, 0.16]}><capsuleGeometry args={[0.08, 0.72, 4, 8]} /><meshStandardMaterial color={tone} roughness={0.86} /></mesh>
      <mesh position={[-0.16, 0.48, 0]}><cylinderGeometry args={[0.09, 0.12, 0.9, 12]} /><meshStandardMaterial color={tone} roughness={0.86} /></mesh>
      <mesh position={[0.16, 0.48, 0]}><cylinderGeometry args={[0.09, 0.12, 0.9, 12]} /><meshStandardMaterial color={tone} roughness={0.86} /></mesh>
      <mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.42, 0.48, 0.08, 24]} /><meshStandardMaterial color="#927b5e" metalness={0.5} roughness={0.42} /></mesh>
    </group>
  );
}


function WindowBay({ side, z }: { side: -1 | 1; z: number }) {
  return (
    <group position={[side * 4.22, 0, z]} rotation={[0, side * Math.PI / 2, 0]}>
      <mesh position={[0, 2.45, 0]}><planeGeometry args={[2.35, 2.9]} /><meshPhysicalMaterial color="#d9e3e5" transparent opacity={0.22} roughness={0.12} metalness={0.12} side={THREE.DoubleSide} /></mesh>
      {[-1.2, 1.2].map((x) => <mesh key={x} position={[x, 2.45, 0.025]}><boxGeometry args={[0.055, 3.02, 0.08]} /><meshStandardMaterial color="#b99b6a" metalness={0.78} roughness={0.28} /></mesh>)}
      {[-1.45, 0, 1.45].map((y) => <mesh key={y} position={[0, 2.45 + y, 0.025]}><boxGeometry args={[2.45, 0.055, 0.08]} /><meshStandardMaterial color="#b99b6a" metalness={0.78} roughness={0.28} /></mesh>)}
    </group>
  );
}

function LoungeChair({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.58, 0]} castShadow><boxGeometry args={[1.35, 0.22, 0.9]} /><meshStandardMaterial color="#5b493b" roughness={0.9} /></mesh>
      <mesh position={[0, 1.12, -0.34]} rotation={[-0.12, 0, 0]} castShadow><boxGeometry args={[1.35, 1.05, 0.2]} /><meshStandardMaterial color="#665342" roughness={0.9} /></mesh>
      {[-0.52, 0.52].map((x) => <mesh key={x} position={[x, 0.28, 0]}><cylinderGeometry args={[0.035, 0.035, 0.55, 10]} /><meshStandardMaterial color="#b99b6a" metalness={0.65} roughness={0.34} /></mesh>)}
    </group>
  );
}

function FoldedDisplay({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.62, 0]} castShadow><boxGeometry args={[2.1, 0.14, 1.15]} /><meshStandardMaterial color="#4a3528" roughness={0.62} /></mesh>
      {Array.from({ length: 3 }).map((_, index) => <mesh key={index} position={[-0.48 + index * 0.48, 0.78 + (index % 2) * 0.06, 0]} castShadow><boxGeometry args={[0.42, 0.16, 0.82]} /><meshStandardMaterial color={["#e6dfd2", "#66695b", "#6c3434"][index]} roughness={0.88} /></mesh>)}
      {[-0.82, 0.82].map((x) => <mesh key={x} position={[x, 0.28, 0]}><cylinderGeometry args={[0.035, 0.035, 0.55, 10]} /><meshStandardMaterial color="#b99b6a" metalness={0.62} roughness={0.35} /></mesh>)}
    </group>
  );
}

function ExteriorEntry() {
  return (
    <group position={[0, 0, 8.3]}>
      <mesh position={[0, 4.45, 0]} castShadow><boxGeometry args={[8.6, 0.42, 0.55]} /><meshStandardMaterial color="#b7ad9f" roughness={0.86} /></mesh>
      {[-3.35, -1.15, 1.15, 3.35].map((x) => <group key={x} position={[x, 0, 0]}>
        <mesh position={[0, 2.1, 0]} castShadow><boxGeometry args={[0.34, 4.2, 0.55]} /><meshStandardMaterial color="#c7bdae" roughness={0.88} /></mesh>
        <mesh position={[0, 4.22, 0]}><boxGeometry args={[0.56, 0.12, 0.72]} /><meshStandardMaterial color="#a98e68" metalness={0.38} roughness={0.48} /></mesh>
      </group>)}
      <mesh position={[0, 4.92, -0.08]}><boxGeometry args={[3.8, 0.08, 0.12]} /><meshStandardMaterial color="#b99b6a" emissive="#8c7047" emissiveIntensity={0.35} metalness={0.7} roughness={0.3} /></mesh>
      <Html position={[0, 5.35, 0.12]} center transform distanceFactor={9}><div className="nn-3d-wall-sign nn-3d-exterior-sign"><span>NN</span><small>NERO NOREN</small></div></Html>
      <mesh position={[0, 0.02, 0.2]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.92, 48]} /><meshStandardMaterial color="#b99b6a" metalness={0.58} roughness={0.38} /></mesh>
      <Html position={[0, 0.04, 0.2]} rotation={[-Math.PI / 2, 0, 0]} center transform distanceFactor={6}><div className="nn-3d-floor-mark">NN</div></Html>
    </group>
  );
}


function PendantRail({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}><cylinderGeometry args={[0.035, 0.035, 5.6, 12]} /><meshStandardMaterial color="#b99b6a" metalness={0.82} roughness={0.25} /></mesh>
      {[-1.8, 0, 1.8].map((x) => <group key={x} position={[x, -0.05, 0]}>
        <mesh position={[0, -0.52, 0]}><cylinderGeometry args={[0.012, 0.012, 0.92, 8]} /><meshStandardMaterial color="#4b4032" metalness={0.45} roughness={0.4} /></mesh>
        <mesh position={[0, -1.02, 0]} rotation={[Math.PI, 0, 0]}><cylinderGeometry args={[0.18, 0.42, 0.24, 24, 1, true]} /><meshStandardMaterial color="#b99b6a" metalness={0.72} roughness={0.3} side={THREE.DoubleSide} /></mesh>
        <pointLight position={[0, -1.1, 0]} intensity={1.1} distance={5} color="#f3d6a3" />
      </group>)}
    </group>
  );
}

function ShowroomWorld({ progress, products, onSelect, phase }: { progress: MotionValue<number>; products: Product[]; onSelect: (product: Product) => void; phase: string }) {
  const cameraTarget = useRef(new THREE.Vector3(0, 1.7, 5.6));
  const lookTarget = useRef(new THREE.Vector3(0, 1.35, -4));
  const warm = phase === "evening" || phase === "night";
  const shirts = products.filter((product) => product.type === "shirt");
  const trousers = products.filter((product) => product.type === "trouser");
  
  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(progress.get(), 0, 1);
    const z = THREE.MathUtils.lerp(13.5, -40.6, p);
    const x = Math.sin(p * Math.PI * 2) * 0.42;
    cameraTarget.current.set(x, 1.68 + Math.sin(p * Math.PI) * 0.08, z);
    lookTarget.current.set(-x * 0.25, 1.45, z - 5.2);
    state.camera.position.lerp(cameraTarget.current, 1 - Math.exp(-delta * 2.5));
    state.camera.lookAt(lookTarget.current);
  });
  return (
    <>
      <color attach="background" args={[warm ? "#24201b" : "#c8c1b5"]} />
      <fog attach="fog" args={[warm ? "#24201b" : "#c8c1b5", 18, 72]} />
      <ambientLight intensity={warm ? 0.48 : 0.72} />
      <directionalLight position={[-7, 10, 4]} intensity={warm ? 1.05 : 2.1} color={warm ? "#f2c98e" : "#fff0d9"} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 4, -25]} intensity={warm ? 3 : 1.2} color="#d6b47b" distance={20} />
      <Environment preset="apartment" />
      <ExteriorEntry />\n      <PendantRail position={[0, 4.75, -14]} />\n      <PendantRail position={[0, 4.75, -31]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -24]} receiveShadow><planeGeometry args={[9, 66]} /><meshStandardMaterial color="#b6aa99" roughness={0.9} /></mesh>
      <mesh position={[-4.35, 2.5, -24]}><boxGeometry args={[0.22, 5, 66]} /><meshStandardMaterial color="#c7c0b5" roughness={0.92} /></mesh>
      <mesh position={[4.35, 2.5, -24]}><boxGeometry args={[0.22, 5, 66]} /><meshStandardMaterial color="#c7c0b5" roughness={0.92} /></mesh>
      <mesh position={[0, 5.05, -24]}><boxGeometry args={[8.8, 0.18, 66]} /><meshStandardMaterial color="#d8d1c6" roughness={0.92} /></mesh>
      {ROOMS.slice(1).map((room, index) => {
        const z = -index * 8.7 - 1.8;
        return <group key={room.id}>
          <WindowBay side={-1} z={z - 3.8} />
          <WindowBay side={1} z={z - 3.8} />
          <Arch position={[0, 0, z]} scale={1.2} />
          <mesh position={[-3.65, 2.3, z - 3.7]}><boxGeometry args={[0.08, 4.6, 0.08]} /><meshStandardMaterial color="#a99a85" /></mesh>
          <mesh position={[3.65, 2.3, z - 3.7]}><boxGeometry args={[0.08, 4.6, 0.08]} /><meshStandardMaterial color="#a99a85" /></mesh>
          <mesh position={[0, 0.015, z - 4.2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7.7, 0.035]} /><meshStandardMaterial color="#a88d62" metalness={0.55} roughness={0.35} /></mesh>
        </group>;
      })}
      <group position={[0, 0, -1.8]}>
        <mesh position={[0, 2.7, -0.35]}><boxGeometry args={[2.8, 1.4, 0.22]} /><meshStandardMaterial color="#201c18" roughness={0.42} /></mesh>
        <Html position={[0, 2.75, -0.2]} center transform distanceFactor={7}>
          <div className="nn-3d-wall-sign"><span>NN</span><small>NERO NOREN</small></div>
        </Html>
        <mesh position={[0, 0.58, -0.1]} castShadow><boxGeometry args={[2.2, 1.05, 0.78]} /><meshStandardMaterial color="#4a3528" roughness={0.52} /></mesh>
        <mesh position={[0, 1.13, -0.1]}><boxGeometry args={[2.26, 0.08, 0.84]} /><meshStandardMaterial color="#b99b6a" metalness={0.68} roughness={0.32} /></mesh>
        <mesh position={[0.82, 1.36, -0.12]}><boxGeometry args={[0.3, 0.14, 0.22]} /><meshStandardMaterial color="#20201e" roughness={0.38} /></mesh>
        <mesh position={[0.82, 1.45, -0.12]}><boxGeometry args={[0.26, 0.16, 0.035]} /><meshStandardMaterial color="#a8aaa4" metalness={0.2} roughness={0.25} /></mesh>
        <LoungeChair position={[-2.2, 0, 0.5]} />
        <LoungeChair position={[2.2, 0, 0.5]} />
      </group>
      <group position={[0, 0, -10.5]}>
        <Rail products={shirts} position={[-1.25, 0, 0]} onSelect={onSelect} />
        <Mannequin position={[2.2, 0, -1.1]} />
      </group>
      <group position={[0, 0, -19.2]}>
        <FoldedDisplay position={[0, 0, 0]} />
        <Rail products={trousers} position={[0, 0, -1.7]} onSelect={onSelect} />
        <Mannequin position={[-2.5, 0, -0.7]} tone="#d6cbbb" />
      </group>
      <group position={[0, 0, -28]}>
        <mesh position={[0, 1.7, 0]}><boxGeometry args={[0.16, 3.4, 0.08]} /><meshStandardMaterial color="#b49a76" metalness={0.72} roughness={0.26} /></mesh>
        <mesh position={[0, 1.7, 0.06]}><planeGeometry args={[1.45, 3.1]} /><meshStandardMaterial color="#77716a" metalness={0.85} roughness={0.12} /></mesh>
        <Mannequin position={[-2.1, 0, -1]} />
        <mesh position={[2.1, 1.4, -1]}><boxGeometry args={[1.5, 2.8, 0.08]} /><meshStandardMaterial color="#4b382b" roughness={0.7} /></mesh>
      </group>
      <group position={[0, 0, -36.5]}>
        <Mannequin position={[-1.5, 0, 0]} />
        <Mannequin position={[1.5, 0, -0.6]} tone="#d6cbbb" />
        <mesh position={[0, 0.65, -2]}><boxGeometry args={[2.6, 1.25, 0.08]} /><meshStandardMaterial color="#4b382b" roughness={0.68} /></mesh>
        <Html position={[0, 0.7, -1.9]} center transform distanceFactor={7}><div className="nn-3d-room-label">BOYS COLLECTION<br /><span>CATALOGUE PREVIEW</span></div></Html>
      </group>
      <group position={[0, 0, -45]}>
        <Arch position={[0, 0, -1]} scale={1.15} color="#b4a48e" />
        <mesh position={[0, 1.45, -2]}><boxGeometry args={[2.3, 2.9, 0.12]} /><meshStandardMaterial color="#4a382c" roughness={0.62} /></mesh>
        <Html position={[0, 1.5, -1.85]} center transform distanceFactor={6}><div className="nn-3d-room-label">PRIVATE FITTING<br /><span>BY APPOINTMENT</span></div></Html>
      </group>
    </>
  );
}

export function NNSpatialShowroom({ products, onProductSelect, onRoom }: { products: Product[]; onProductSelect: (product: Product) => void; onRoom: (id: string) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState("afternoon");
  const activeRoom = ROOMS[activeIndex];

  useEffect(() => {
    setPhase(phaseFromClock());
    const timer = window.setInterval(() => setPhase(phaseFromClock()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      const next = Math.min(ROOMS.length - 1, Math.round(value * (ROOMS.length - 1)));
      setActiveIndex(next);
      window.dispatchEvent(new CustomEvent("nn:room-change", { detail: { name: ROOMS[next].name, number: ROOMS[next].number } }));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const jumpTo = (index: number) => {
    const element = sectionRef.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY + window.innerHeight * index;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section className="nn-spatial" ref={sectionRef} id="journey" aria-label="Explore the NERO NOREN spatial showroom">
      <div className="nn-spatial__sticky">
        <Canvas camera={{ position: [0, 1.7, 13.5], fov: 48 }} dpr={[1, 1.5]} shadows gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
          <ShowroomWorld progress={scrollYProgress} products={products} onSelect={onProductSelect} phase={phase} />
        </Canvas>
        <div className="nn-spatial__grain" />
        <div className="nn-spatial__topline"><span>NERO NOREN <i>—</i> THE FLAGSHIP HOUSE</span><span>{phase.toUpperCase()} LIGHT · 001</span></div>
        <div className="nn-spatial__copy" key={activeRoom.id}>
          <p className="nn-eyebrow">{activeRoom.subtitle}</p>
          <h2>{activeRoom.name === "The arrival" ? <>A different way<br /><em>to experience style.</em></> : activeRoom.name === "Reception" ? <>Welcome to<br /><em>a quieter space.</em></> : <>{activeRoom.name.split(" ").slice(0, -1).join(" ")}<br /><em>{activeRoom.name.split(" ").slice(-1)[0]}.</em></>}</h2>
          <p>{activeRoom.description}</p>
          <button className="nn-spatial__action" onClick={() => onRoom(activeRoom.id)}>{activeRoom.action}<ArrowUpRight size={15} /></button>
        </div>
        <nav className="nn-spatial__rooms" aria-label="Showroom navigation">
          {ROOMS.map((room, index) => <button key={room.id} className={activeIndex === index ? "is-active" : ""} onClick={() => jumpTo(index)} aria-current={activeIndex === index ? "step" : undefined}><span>{room.number}</span><b>{room.name}</b></button>)}
        </nav>
        <div className="nn-spatial__bottom"><span>SCROLL TO WALK THROUGH THE HOUSE</span><span>{activeRoom.number} / 07</span><div><i style={{ width: ((activeIndex + 1) / ROOMS.length) * 100 + "%" }} /></div></div>
        <div className="nn-spatial__shop"><Link href="/collection"><ShoppingBag size={14} /> SHOP IN 2D <ArrowUpRight size={13} /></Link></div>
        <div className="nn-spatial__hint"><MoveUpRight size={13} /> Scroll to move · Select a garment to inspect</div>
      </div>
      <div className="nn-spatial__scroll-track" aria-hidden="true" />
    </section>
  );
}
