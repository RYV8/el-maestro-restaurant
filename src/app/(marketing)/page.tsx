import { Ambiance } from "@/components/sections/home/Ambiance";
import { Hero } from "@/components/sections/home/Hero";
import { MenuHighlights } from "@/components/sections/home/MenuHighlights";
import { Reservation } from "@/components/sections/home/Reservation";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuHighlights />
      <Ambiance />
      <Reservation />
    </>
  );
}
