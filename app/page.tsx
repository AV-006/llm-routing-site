import { CTA } from "@/components/sections/CTA";
import { CommandPalette } from "@/components/CommandPalette";
import { DemoPreview } from "@/components/sections/DemoPreview";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ModelTiers } from "@/components/sections/ModelTiers";
import { Navbar } from "@/components/sections/Navbar";

export default function Home() {
  return (
    <div className="bg-background">
      <CommandPalette />
      <Navbar />
      <main
        aria-label="RouteIQ landing page content"
        className="overflow-x-hidden divide-y divide-border/60"
      >
        <Hero />
        <HowItWorks />
        <ModelTiers />
        <DemoPreview />
        <CTA />
      </main>
      <footer className="border-t border-border/60 px-6 py-6">
        <div className="mx-auto flex max-w-screen-xl flex-col gap-2 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>RouteIQ · HACK'A'WAR 2026 · Team Bug Swatters</p>
          <p>Built on Amazon Bedrock</p>
        </div>
      </footer>
    </div>
  );
}
