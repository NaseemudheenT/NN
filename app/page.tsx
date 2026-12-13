import type { Metadata } from "next";
import { FlagshipExperience } from "@/components/flagship/FlagshipExperience";
import { loadCatalogue } from "@/lib/catalog";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "NERO NOREN — Dress with intention",
  description: "Enter the NERO NOREN flagship house. Considered modern menswear for men and boys.",
};

export default async function Home() {
  const { products } = await loadCatalogue();
  return <FlagshipExperience products={products} />;
}
