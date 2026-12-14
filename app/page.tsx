import type { Metadata } from "next";
import Rebranding from "@/components/redesign/Rebranding";
// The full front page is parked in HomePage while the rebranding page is up.
// To bring it back: render <HomePage /> below instead (and restore the
// metadata), or check out the git tag advio-site-2026-12-14.
// import HomePage from "@/components/redesign/HomePage";

export const metadata: Metadata = {
  title: "Advio — Vi får et nyt udtryk",
  description: "Advio er midt i en rebranding. Vores nye hjemmeside er næsten klar.",
};

export default function Home() {
  return <Rebranding />;
}
