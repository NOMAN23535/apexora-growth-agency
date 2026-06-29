import type { Metadata } from "next";
import { PortfolioClient } from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore ApexOra's portfolio across packaging design, UI/UX, web development, and digital marketing.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
