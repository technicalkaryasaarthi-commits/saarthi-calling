import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col bg-background w-full">
      <main className="flex-1">
        <Hero />
        <Features />
      </main>
    </div>
  );
}
