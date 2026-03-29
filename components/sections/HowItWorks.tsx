"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { fadeUp, fadeUpVariants, standardTransition } from "@/lib/animations";

interface StepItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  tagClasses: string;
}

const steps: StepItem[] = [
  {
    id: "01",
    title: "Feature Extraction",
    description:
      "RouteIQ decomposes every prompt into measurable signals - token count, syntactic complexity, domain vocabulary, question type, and code-generation markers.",
    tags: [
      "token_count",
      "domain_keywords",
      "question_type",
      "code_signals",
      "reasoning_depth",
    ],
    tagClasses: "bg-muted text-foreground border-border/70",
  },
  {
    id: "02",
    title: "Complexity Classifier",
    description:
      "A two-layer classifier - deterministic rule engine backed by a fine-tuned MiniLM sentence embedding model - produces a 0-100 complexity score plus capability tags.",
    tags: ["rule_engine", "MiniLM-L6-v2", "scikit-learn", "score: 0-100"],
    tagClasses: "bg-muted text-foreground border-border/70",
  },
  {
    id: "03",
    title: "Routing Decision + Telemetry",
    description:
      "Score, capability tags, and configurable cost/quality/latency weights determine the Bedrock model tier. Every decision is logged with routing reason, actual cost, and latency.",
    tags: ["bedrock_invoke", "routing_reason", "cost_usd", "latency_ms"],
    tagClasses: "bg-muted text-foreground border-border/70",
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={sectionRef} className="px-6 py-28">
      <div className="mx-auto max-w-screen-xl rounded-xl border border-border/60 bg-card p-8">
        <motion.p
          {...fadeUp}
          className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase"
        >
          {"// HOW IT WORKS"}
        </motion.p>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUpVariants}
          className="mt-4 text-3xl font-bold tracking-tight text-foreground"
        >
          Three layers of intelligence
        </motion.h2>
        <motion.p
          {...fadeUp}
          className="mt-4 max-w-2xl text-muted-foreground"
        >
          RouteIQ combines deterministic rules, embeddings, and cost-aware model
          policying into one transparent routing middleware.
        </motion.p>

        <div className="relative mt-14 space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...standardTransition, delay: index * 0.08 }}
              className="relative grid grid-cols-[80px_1fr] gap-6"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ x: 2 }}
                  className="flex h-16 w-16 items-center justify-center rounded-xl border border-border/70 bg-background font-mono text-lg text-foreground"
                >
                  {step.id}
                </motion.div>
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
                    style={{ transformOrigin: "top" }}
                    className="absolute left-8 top-16 h-[calc(100%+48px)] border-l border-dashed border-border"
                  />
                )}
              </div>

              <div className="space-y-4 pb-2">
                <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                <p className="max-w-3xl leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className={`${step.tagClasses} font-mono text-[11px] transition-colors hover:bg-foreground hover:text-background`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
