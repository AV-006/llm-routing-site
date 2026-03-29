"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fadeUpVariants } from "@/lib/animations";

export function CTA() {
  return (
    <section
      id="architecture"
      className="border-t border-border/60 px-6 py-28"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariants}
        className="mx-auto flex max-w-screen-xl flex-col items-center text-center"
      >
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          {"// ARCHITECTURE"}
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Want the full architecture?
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          System design, classifier logic, AWS service breakdown, and
          implementation details.
        </p>
        <Link
          href="/detail"
          className={cn(
            buttonVariants(),
            "mt-8 inline-flex items-center gap-2 bg-foreground font-medium text-background hover:bg-foreground/90",
          )}
        >
          EXPLORE THE DEEP DIVE <ArrowRight className="size-4" />
        </Link>
      </motion.div>
    </section>
  );
}
