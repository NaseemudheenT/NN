import type { Metadata } from "next";
import { FlagshipApp } from "@/components/experience/FlagshipApp";
import { loadCatalogue } from "@/lib/catalog";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "NERO NOREN — Timeless style, made personal",
  description: "Enter the NERO NOREN flagship house. Discover considered modern menswear for men and boys.",
};

export default async function Home() {
  const { products } = await loadCatalogue();
  return <FlagshipApp products={products} />;
}
