"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { fadeUpVariants, staggerContainer, standardTransition } from "@/lib/animations";

interface PromptRow {
  prompt: string;
  tier: "TIER 1" | "TIER 2" | "TIER 3";
  cost: string;
}

const promptRows: PromptRow[] = [
  { prompt: "What is the capital of France?", tier: "TIER 1", cost: "$0.000004" },
  {
    prompt: "Write a Python merge sort with O(n log n) proof",
    tier: "TIER 2",
    cost: "$0.0024",
  },
  {
    prompt: "Analyze geopolitical causes of the 2008 financial crisis",
    tier: "TIER 3",
    cost: "$0.0087",
  },
  {
    prompt: "Translate 'hello world' to Spanish",
    tier: "TIER 1",
    cost: "$0.000003",
  },
];

const tierStyles: Record<PromptRow["tier"], string> = {
  "TIER 1": "bg-muted text-foreground border-border/70",
  "TIER 2": "bg-muted text-foreground border-border/70",
  "TIER 3": "bg-muted text-foreground border-border/70",
};

export function DemoPreview() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    let value = 0;
    const timer = setInterval(() => {
      value += 2;
      setCounter(Math.min(value, 68));
      if (value >= 68) {
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="demo" className="px-6 py-28">
      <div className="mx-auto grid max-w-screen-xl gap-8 lg:grid-cols-5">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            {"// DEMO PREVIEW"}
          </p>
        </div>
        <Card className="overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:col-span-3">
          <div className="flex items-center justify-between border-b border-border bg-muted px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-destructive" />
              <span className="size-2.5 rounded-full bg-muted-foreground/70" />
              <span className="size-2.5 rounded-full bg-primary" />
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              routeiq_demo - POST /route
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-4 bg-muted p-6 font-mono text-sm"
          >
            {promptRows.map((row, index) => (
              <motion.div
                key={row.prompt}
                variants={fadeUpVariants}
                transition={{ ...standardTransition, delay: index * 0.02 }}
              >
                <motion.div whileHover={{ backgroundColor: "hsl(var(--muted))" }}>
                  <Card className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-background p-6 md:grid-cols-[1fr_auto_auto] md:items-center">
                    <p className="text-foreground">{row.prompt}</p>
                    <Badge
                      variant="secondary"
                      className={`w-fit border font-mono text-[10px] ${tierStyles[row.tier]}`}
                    >
                      {row.tier}
                    </Badge>
                    <p className="font-mono text-muted-foreground">{row.cost}</p>
                  </Card>
                </motion.div>
              </motion.div>
            ))}

            <Card className="mt-6 grid gap-4 rounded-xl border border-border bg-card p-6 md:grid-cols-2 md:items-center">
              <div>
                <p className="font-mono text-4xl font-semibold text-foreground">68%</p>
                <p className="text-xs tracking-[0.2em] text-muted-foreground">
                  COST SAVED vs always-Opus
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-lg font-semibold text-foreground">$0.011 vs $0.034</p>
                <p className="text-xs tracking-[0.2em] text-muted-foreground">
                  ROUTEIQ vs BASELINE
                </p>
              </div>
            </Card>
          </motion.div>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card className="rounded-xl border border-border/60 bg-card p-8 text-center shadow-sm">
            <p className="font-mono text-5xl font-semibold text-foreground">{counter}%</p>
            <p className="mt-3 text-muted-foreground">
              vs always-using-Opus baseline
            </p>
          </Card>

          <Card className="rounded-xl border border-border/60 bg-card p-6 shadow-sm">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground">
              MODEL DISTRIBUTION
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-foreground">Tier 1</span>
                  <span className="font-mono text-foreground">55%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-sm bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "55%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-foreground">Tier 2</span>
                  <span className="font-mono text-foreground">33%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-sm bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "33%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-foreground">Tier 3</span>
                  <span className="font-mono text-foreground">12%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-sm bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "12%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
