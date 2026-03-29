"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { fadeUp, fadeUpVariants, staggerContainer, standardTransition } from "@/lib/animations";

interface TierItem {
  label: string;
  name: string;
  models: string;
  score: string;
  useCases: string;
  cost: string;
  accentClass: string;
  badgeClass: string;
  scoreClass: string;
  recommended?: boolean;
}

const tiers: TierItem[] = [
  {
    label: "TIER 1",
    name: "Lightweight",
    models: "Claude Haiku, Llama 3.1 8B, Titan Express",
    score: "Score: 0-30",
    useCases:
      "Short factual Q&A, simple transformations, quick multilingual conversion, and low-risk support interactions.",
    cost: "~$0.000003 - $0.0002 / request",
    accentClass: "border-t-2 border-border",
    badgeClass: "text-foreground",
    scoreClass: "bg-muted text-foreground border-border/70",
  },
  {
    label: "TIER 2",
    name: "Balanced",
    models: "Claude Sonnet, Llama 3.1 70B, Cohere Command R",
    score: "Score: 31-70",
    useCases:
      "Code generation, analytical writeups, medium-depth reasoning, and domain tasks requiring stronger context handling.",
    cost: "~$0.0007 - $0.0030 / request",
    accentClass: "border-t-2 border-primary",
    badgeClass: "text-foreground",
    scoreClass: "bg-muted text-foreground border-border/70",
    recommended: true,
  },
  {
    label: "TIER 3",
    name: "Frontier",
    models: "Claude Opus, high-capability long-context frontier models",
    score: "Score: 71-100",
    useCases:
      "Complex synthesis, advanced strategic reasoning, high-stakes analysis, and long-context multi-document tasks.",
    cost: "~$0.0040 - $0.02+ / request",
    accentClass: "border-t-2 border-border",
    badgeClass: "text-foreground",
    scoreClass: "bg-muted text-foreground border-border/70",
  },
];

export function ModelTiers() {
  return (
    <section id="tiers" className="px-6 py-28">
      <div className="mx-auto max-w-screen-xl">
        <motion.p
          {...fadeUp}
          className="text-center font-mono text-[11px] tracking-widest text-muted-foreground uppercase"
        >
          {"// MODEL TIERS"}
        </motion.p>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          className="mt-4 text-center text-3xl font-bold tracking-tight text-foreground"
        >
          Model Tiers by Prompt Complexity
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.label}
              variants={fadeUpVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              transition={standardTransition}
              className="h-full"
            >
              <Card className={`relative flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm transition-colors duration-300 hover:border-border ${tier.accentClass}`}>
                <div className="flex h-full flex-col gap-4 p-6">
                  {tier.recommended && (
                    <span className="absolute right-4 top-4 rounded-sm bg-foreground px-2 py-0.5 font-mono text-[10px] text-background">
                      RECOMMENDED
                    </span>
                  )}
                  <Badge variant="outline" className={`w-fit font-mono ${tier.badgeClass}`}>
                    {tier.label}
                  </Badge>
                  <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
                  <p className="text-sm text-muted-foreground">{tier.models}</p>
                  <Badge
                    variant="secondary"
                    className={`w-fit rounded-sm border font-mono ${tier.scoreClass}`}
                  >
                    {tier.score}
                  </Badge>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {tier.useCases}
                  </p>
                  <p className={`mt-auto font-mono text-sm font-bold ${tier.badgeClass}`}>
                    {tier.cost}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 text-center font-mono text-sm text-muted-foreground">
          + Capability overrides: code_gen → min Tier 2 · long_context → min
          Tier 2 · math_reasoning → min Tier 3
        </p>
      </div>
    </section>
  );
}
