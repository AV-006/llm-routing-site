"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FileCode2, Layers3, PlaySquare, Route } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";

interface CommandAction {
  label: string;
  hint: string;
  icon: ComponentType<{ className?: string }>;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const actions: CommandAction[] = [
    {
      label: "Open hero section",
      hint: "H",
      icon: Route,
      run: () => {
        document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
        toast.success("Hero opened");
      },
    },
    {
      label: "Go to model tiers",
      hint: "T",
      icon: Layers3,
      run: () => {
        document.getElementById("tiers")?.scrollIntoView({ behavior: "smooth" });
        toast.success("Tiers opened");
      },
    },
    {
      label: "Open demo preview",
      hint: "D",
      icon: PlaySquare,
      run: () => {
        document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
        toast.success("Demo opened");
      },
    },
    {
      label: "Open architecture page",
      hint: "A",
      icon: FileCode2,
      run: () => {
        router.push("/detail");
        toast.success("Architecture opened");
      },
    },
  ];

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <Command>
        <CommandInput placeholder="Search sections or actions..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            {actions.map((action) => (
              <CommandItem
                key={action.label}
                onSelect={() => {
                  action.run();
                  setOpen(false);
                }}
              >
                <action.icon className="size-4" />
                {action.label}
                <CommandShortcut>{action.hint}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
