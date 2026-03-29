"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { standardTransition } from "@/lib/animations";
import { ThemeToggle } from "@/components/theme-toggle";

interface NavItem {
  label: string;
  href: string;
}

function useNavItems(): NavItem[] {
  const pathname = usePathname();
  const prefix = pathname === "/detail" ? "/" : "";
  return [
    { label: "How It Works", href: `${prefix}#how-it-works` },
    { label: "Model Tiers", href: `${prefix}#tiers` },
    { label: "Demo", href: `${prefix}#demo` },
    { label: "Architecture", href: "/detail" },
  ];
}

export function Navbar() {
  const pathname = usePathname();
  const isDetail = pathname === "/detail";
  const navItems = useNavItems();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-300",
        isScrolled
          ? "border-b border-border bg-background/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-screen-xl items-center justify-between px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4">
        <div className="flex min-w-0 items-center gap-3 md:gap-4">
          {isDetail ? (
            <Link
              href="/"
              className="shrink-0 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              ← Back to Overview
            </Link>
          ) : null}
          <Link
            href="/"
            className="font-sans text-xl font-semibold tracking-tight"
          >
            <span className="text-foreground">Route </span>
            <span className="text-primary">IQ</span>
          </Link>
        </div>

        <NavigationMenu className="hidden justify-self-center lg:flex">
          <NavigationMenuList>
            {navItems.map((item) => {
              const isArchitectureActive =
                item.label === "Architecture" && isDetail;
              return (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink
                    href={item.href}
                    className={cn(
                      "rounded-md px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground",
                      isArchitectureActive &&
                        "font-medium text-foreground underline decoration-2 underline-offset-4",
                    )}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          {!isDetail ? (
            <Link
              href="/detail"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "hidden rounded-md border-border/70 bg-card text-foreground hover:bg-muted lg:inline-flex",
              )}
            >
              View Architecture →
            </Link>
          ) : null}
          <Sheet>
            <SheetTrigger>
              <span
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "border-border/70 bg-card text-foreground lg:hidden",
                )}
                aria-label="Open mobile navigation"
              >
                <Menu className="size-5" />
              </span>
            </SheetTrigger>
            <SheetContent side="right" className="border-border bg-card">
              <SheetHeader>
                <SheetTitle className="font-sans text-foreground">
                  Route<span className="text-primary">IQ</span>
                </SheetTitle>
              </SheetHeader>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={standardTransition}
                className="mt-8 flex flex-col gap-4"
              >
                {isDetail ? (
                  <Link
                    href="/"
                    className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    ← Back to Overview
                  </Link>
                ) : null}
                {navItems.map((item) => {
                  const isArchitectureActive =
                    item.label === "Architecture" && isDetail;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                        isArchitectureActive &&
                          "font-medium text-foreground underline decoration-2 underline-offset-4",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                {!isDetail ? (
                  <Link
                    href="/detail"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "mt-4 border-border/70 bg-card text-foreground hover:bg-muted",
                    )}
                  >
                    View Architecture →
                  </Link>
                ) : null}
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
