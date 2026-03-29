"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fadeUp, fadeUpVariants, staggerContainer } from "@/lib/animations";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "50-70%", label: "COST SAVINGS" },
  { value: "<200ms", label: "ROUTING OVERHEAD" },
  { value: "<5%", label: "QUALITY DELTA" },
];

const container: Variants = staggerContainer;

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center px-6 py-28 pt-24"
    >
      <div className="bg-texture pointer-events-none absolute inset-0" />
      <motion.div
        variants={container}
        initial="initial"
        animate="animate"
        className="relative mx-auto flex w-full max-w-screen-xl flex-col items-start rounded-xl border border-border/60 bg-card px-8 py-16 text-left"
      >
        <motion.div {...fadeUp} className="absolute left-8 top-8">
          <Badge
            variant="outline"
            className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
          >
            AWS BEDROCK · HACKATHON 2025
          </Badge>
        </motion.div>

        <motion.h1
          variants={fadeUpVariants}
          className="mt-12 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          <span className="block text-foreground">Intelligent LLM Routing</span>
          <span className="block font-[300] text-foreground">
            for cost-aware Bedrock inference
          </span>
        </motion.h1>

        <motion.p variants={fadeUpVariants} className="mt-6 max-w-3xl text-muted-foreground">
          RouteIQ is the middleware layer that automatically matches every
          prompt to the optimal LLM - balancing cost, quality, and latency
          using complexity analysis across Amazon Bedrock&apos;s full model
          catalog.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="#demo"
            className={cn(
              buttonVariants(),
              "bg-foreground font-medium text-background hover:bg-foreground/90",
            )}
          >
            SEE LIVE DEMO
          </Link>
          <Link
            href="/detail"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-border/70 bg-card text-foreground hover:bg-muted",
            )}
          >
            ARCHITECTURE DEEP DIVE →
          </Link>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="mt-12 w-full max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col py-4 sm:border-r sm:border-border last:sm:border-r-0"
              >
                <span className="font-mono text-6xl font-bold text-foreground">
                  {stat.value}
                </span>
                <span className="mt-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
