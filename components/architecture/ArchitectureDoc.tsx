"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion, useInView } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/sections/Navbar";
import { fadeUpVariants, standardTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

const sectionEase = [0.25, 0.46, 0.45, 0.94] as const;

function SectionMotion({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, ease: sectionEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
      {children}
    </p>
  );
}

function FigureBlock({
  src,
  alt,
  caption,
  wrapperClassName,
}: {
  src: string;
  alt: string;
  caption: string;
  wrapperClassName?: string;
}) {
  return (
    <SectionMotion className={wrapperClassName}>
      <div
        className={cn(
          "relative mt-8 mb-2 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950",
          wrapperClassName && "mt-0",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="block w-full opacity-90 transition-opacity duration-300 hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_40px_rgba(0,0,0,0.4)]" />
      </div>
      <p className="mb-8 text-center font-mono text-[11px] text-muted-foreground">
        {caption}
      </p>
    </SectionMotion>
  );
}

function useCountUpTrigger(
  target: number,
  duration = 1200,
  trigger: boolean,
) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

const listStaggerParent = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
} as const;

const flowSteps = ["PROMPT", "ANALYZER", "ROUTER", "BEST MODEL"] as const;

const features = [
  {
    n: "01",
    title: "Complexity analysis",
    body: "Scores prompt difficulty using token count, keywords, and structure.",
  },
  {
    n: "02",
    title: "Domain detection",
    body: "Identifies whether the task involves coding, reasoning, math, or general knowledge.",
  },
  {
    n: "03",
    title: "Capability matching",
    body: "Selects the best model tier based on strengths and routing policy.",
  },
  {
    n: "04",
    title: "Latency optimization",
    body: "Preferentially routes latency-sensitive work to faster, cheaper tiers when safe.",
  },
] as const;

const tiers = [
  {
    tier: "lightweight" as const,
    name: "Lightweight",
    score: "[score: 0–30]",
    body: "Fast and low cost for straightforward prompts.",
  },
  {
    tier: "balanced" as const,
    name: "Balanced",
    score: "[score: 31–70]",
    body: "Balanced performance for most production workloads.",
  },
  {
    tier: "frontier" as const,
    name: "Frontier",
    score: "[score: 71–100]",
    body: "Maximum capability for the hardest tasks.",
  },
] as const;

const pipelineSteps = [
  {
    id: "01",
    title: "Input Layer",
    description: "Receives user prompt and request metadata",
  },
  {
    id: "02",
    title: "Analyzer Engine",
    description:
      "Evaluates complexity score, intent classification, and domain tags",
  },
  {
    id: "03",
    title: "Routing Layer",
    description:
      "Applies decision logic with configurable cost, quality, and latency weights",
  },
  {
    id: "04",
    title: "Model Pool",
    description:
      "Executes against Lightweight, Balanced, or Frontier model tier on Amazon Bedrock",
  },
  {
    id: "05",
    title: "Feedback Loop",
    description:
      "Logs routing reason, actual cost, and latency for continuous tuning",
  },
] as const;

const team = [
  {
    initial: "A" as const,
    name: "Aditya",
    role: "Backend & Routing Logic",
    domainTag: "python · fastapi",
  },
  {
    initial: "A" as const,
    name: "Arpit Pandey",
    role: "Frontend & UI Design",
    domainTag: "react · next.js",
  },
  {
    initial: "A" as const,
    name: "Arjun Vinod",
    role: "System Design & Integration",
    domainTag: "aws · bedrock",
  },
  {
    initial: "D" as const,
    name: "Daksh",
    role: "Research & Testing",
    domainTag: "ml · evaluation",
  },
] as const;

function MetricCard({
  label,
  description,
  primary,
  children,
}: {
  label: string;
  description: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      transition={standardTransition}
    >
      <Card
        className={cn(
          "rounded-xl border border-border bg-card shadow-sm",
          primary ? "p-10" : "p-8",
        )}
      >
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        {children}
        <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </Card>
    </motion.div>
  );
}

export function ArchitectureDoc() {
  const pipelineRef = useRef<HTMLElement>(null);
  const pipelineInView = useInView(pipelineRef, { once: true, margin: "-80px" });
  const metricsRef = useRef<HTMLDivElement>(null);
  const metricsInView = useInView(metricsRef, { once: true, margin: "-60px" });
  const costCount = useCountUpTrigger(50, 1000, metricsInView);
  const latencyCount = useCountUpTrigger(40, 1000, metricsInView);
  const accuracyCount = useCountUpTrigger(25, 1000, metricsInView);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="border-b border-border px-6 py-20">
          <div className="mx-auto max-w-screen-xl text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: sectionEase }}
            >
              <SectionLabel>{"// ARCHITECTURE"}</SectionLabel>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                System Architecture
              </h1>
              <p className="mt-8 max-w-2xl text-muted-foreground">
                End-to-end design of the RouteIQ routing layer: problem framing,
                middleware flow, decision logic, Bedrock integration, and measured
                outcomes.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Problem */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-screen-xl">
            <SectionMotion>
              <SectionLabel>{"// 01  PROBLEM"}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                The cost-model mismatch
              </h2>
            </SectionMotion>

            <SectionMotion className="mt-8">
              <Card className="rounded-xl border border-border bg-card p-8 shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3">
                  {[
                    {
                      v: "60%",
                      l: "LLM costs wasted on poor model selection",
                    },
                    {
                      v: "3×",
                      l: "Average cost gap between Lightweight and Frontier models",
                    },
                    {
                      v: "$0",
                      l: "Extra value from over-provisioning simple queries",
                    },
                  ].map((row) => (
                    <div
                      key={row.l}
                      className="flex flex-col py-4 sm:border-r sm:border-border last:sm:border-r-0"
                    >
                      <span className="font-mono text-5xl font-bold text-foreground">
                        {row.v}
                      </span>
                      <span className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                        {row.l}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-border pt-6">
                  <p className="text-muted-foreground">
                    Organizations rely on multiple LLMs with different cost and
                    capability profiles, but static routing sends simple queries to
                    expensive models and leaves difficult work on undersized ones.
                    That mismatch inflates API spend without guaranteeing quality.
                  </p>
                  <p className="mt-4 text-muted-foreground">
                    Symptoms compound: high recurring API cost, added latency when
                    every prompt hits the heaviest endpoint, and uneven answer
                    quality when task complexity is not aligned to model strength.
                    Industry estimates suggest a large share of LLM spend delivers
                    little marginal value because of routing inefficiency.
                  </p>
                </div>
              </Card>
            </SectionMotion>

            <FigureBlock
              src="/cost.png"
              alt="LLM cost usage comparison with and without routing"
              caption="fig. 01 — LLM cost usage with vs without routing"
            />
          </div>
        </section>

        {/* Solution */}
        <section className="px-6 pt-20 pb-8">
          <div className="mx-auto max-w-screen-xl">
            <SectionMotion>
              <SectionLabel>{"// 02  SOLUTION"}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                Intelligent routing middleware
              </h2>
              <p className="mt-8 max-w-3xl text-muted-foreground">
                RouteIQ sits between clients and Amazon Bedrock. Each prompt is
                analyzed, scored, and routed to a tier that balances cost, latency,
                and quality under explicit policy.
              </p>
            </SectionMotion>

            <SectionMotion className="mt-8">
              <div className="flex flex-wrap items-center gap-y-3 font-mono text-[12px]">
                {flowSteps.map((step, i) => (
                  <span key={step} className="flex items-center">
                    {i > 0 ? (
                      <span className="mx-2 text-muted-foreground" aria-hidden>
                        →
                      </span>
                    ) : null}
                    <span
                      className={
                        i === flowSteps.length - 1
                          ? "rounded-md border border-border bg-foreground px-4 py-2 text-background"
                          : "rounded-md border border-border bg-muted px-4 py-2 text-foreground"
                      }
                    >
                      {step}
                    </span>
                  </span>
                ))}
              </div>
            </SectionMotion>

            <FigureBlock
              src="/workflow.png"
              alt="Prompt routing system workflow"
              caption="fig. 02 — prompt routing system workflow"
            />

            <motion.div
              className="mt-8 grid gap-6 sm:grid-cols-2"
              variants={listStaggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              {features.map((f) => (
                <motion.div key={f.n} variants={fadeUpVariants}>
                  <motion.div
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    transition={standardTransition}
                  >
                    <Card className="h-full rounded-xl border border-border bg-card p-6 shadow-sm">
                      <p className="font-mono text-[10px] text-accent">{f.n}</p>
                      <h3 className="mt-2 text-[15px] font-semibold tracking-tight text-foreground">
                        {f.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                        {f.body}
                      </p>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            <FigureBlock
              src="/decision.png"
              alt="LLM model selection decision tree"
              caption="fig. 03 — LLM model selection decision tree"
            />

            <motion.div
              className="mt-8 grid gap-6 md:grid-cols-3"
              variants={listStaggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              {tiers.map((tier) => (
                <motion.div key={tier.name} variants={fadeUpVariants}>
                  <motion.div
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                    transition={standardTransition}
                  >
                    <Card
                      className={cn(
                        "relative h-full rounded-xl border border-border p-6",
                        tier.tier === "lightweight" && "bg-card",
                        tier.tier === "balanced" &&
                          "border-t-2 border-green-500 bg-card shadow-sm",
                        tier.tier === "frontier" && "bg-muted/30",
                      )}
                    >
                      {tier.tier === "balanced" ? (
                        <span className="absolute right-4 top-4 rounded-sm bg-foreground px-2 py-0.5 font-mono text-[10px] text-background">
                          RECOMMENDED
                        </span>
                      ) : null}
                      <h3
                        className={cn(
                          "text-[15px] tracking-tight text-foreground",
                          tier.tier === "lightweight" && "opacity-80",
                          tier.tier === "balanced" && "font-semibold",
                        )}
                      >
                        {tier.name}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                        {tier.score}
                      </p>
                      {tier.tier === "frontier" ? (
                        <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                          [use sparingly]
                        </p>
                      ) : null}
                      <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                        {tier.body}
                      </p>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            <SectionMotion className="mt-8">
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Result
                </p>
                <p className="text-[15px] font-medium text-foreground">
                  Up to 50% cost reduction with maintained response quality
                </p>
              </div>
            </SectionMotion>
          </div>
        </section>

        {/* Architecture pipeline */}
        <section ref={pipelineRef} className="px-6 pt-12 pb-20">
          <div className="mx-auto max-w-screen-xl">
            <SectionMotion>
              <SectionLabel>{"// 03  ARCHITECTURE"}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                System pipeline
              </h2>
              <p className="mt-8 max-w-2xl text-muted-foreground">
                Modular stages from intake through telemetry. Each stage is
                observable and configurable so teams can tune policies without
                rewriting core logic.
              </p>
            </SectionMotion>

            <div className="relative mt-8 space-y-10">
              {pipelineSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...standardTransition, delay: index * 0.06 }}
                  className="relative grid grid-cols-[56px_1fr] gap-6"
                >
                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background font-mono text-sm text-foreground">
                      {step.id}
                    </div>
                    {index < pipelineSteps.length - 1 ? (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={
                          pipelineInView ? { scaleY: 1 } : { scaleY: 0 }
                        }
                        transition={{
                          duration: 0.6,
                          ease: "easeOut",
                          delay: index * 0.05,
                        }}
                        style={{ transformOrigin: "top" }}
                        className="absolute left-6 top-12 h-[calc(100%+40px)] border-l border-dashed border-border"
                      />
                    ) : null}
                  </div>
                  <div className="space-y-2 pb-2">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="max-w-3xl text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <FigureBlock
              src="/architecture.png"
              alt="Smart LLM prompt router cycle"
              caption="fig. 04 — smart LLM prompt router cycle"
              wrapperClassName="mt-12"
            />
          </div>
        </section>

        {/* Results */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-screen-xl">
            <SectionMotion>
              <SectionLabel>{"// 04  RESULTS"}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                Measured impact
              </h2>
            </SectionMotion>

            <div
              ref={metricsRef}
              className="mt-8 grid gap-6 md:grid-cols-3"
            >
              <MetricCard
                primary
                label="Cost reduction"
                description="Reduction in API spend through intelligent routing"
              >
                <p className="font-mono text-6xl font-bold text-foreground">
                  {costCount}%
                </p>
              </MetricCard>
              <MetricCard
                label="Latency improvement"
                description="Faster responses routing simple queries to lightweight models"
              >
                <p className="font-mono text-5xl font-bold text-foreground">
                  {latencyCount === 40 ? "30–40%" : `${latencyCount}%`}
                </p>
              </MetricCard>
              <MetricCard
                label="Accuracy gain"
                description="Better outputs from matching complexity to model capability"
              >
                <p className="font-mono text-5xl font-bold text-foreground">
                  +{accuracyCount}%
                </p>
              </MetricCard>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-screen-xl">
            <SectionMotion>
              <SectionLabel>{"// 05  TEAM"}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                Built by
              </h2>
            </SectionMotion>

            <motion.div
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
              variants={listStaggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              {team.map((member) => (
                <motion.div key={member.name} variants={fadeUpVariants}>
                  <motion.div
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    transition={standardTransition}
                  >
                    <Card className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-sm font-bold text-foreground">
                          {member.initial}
                        </div>
                        <div>
                          <p className="text-[15px] font-semibold leading-tight text-foreground">
                            {member.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-border pt-4">
                        <span className="inline-block rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                          {member.domainTag}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <footer className="mt-24 border-t border-border px-6 py-8">
          <div className="mx-auto flex max-w-screen-xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="font-mono text-[12px] text-muted-foreground">
              RouteIQ
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              AWS Bedrock · Hackathon 2025
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
