"use client";
import { Bell, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function HeaderHUD() {
  const pathname = usePathname();

  const navItems = [
    { label: "Hub", href: "/hub/solo" },
    { label: "Quest", href: "/quest/setup" },
    { label: "Leaderboard", href: "/leaderboard" },
  ];

  return (
    <header className="sticky top-0 w-full bg-[#050505]/90 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 md:px-8 py-3 md:py-4 z-50 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <Link href="/" className="flex items-center gap-2 group">
        <span className="text-xl md:text-2xl font-black font-headline text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary uppercase tracking-tighter group-hover:from-primary group-hover:to-secondary transition-all">
          Date <span className="inline-block w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(255,0,229,0.8)] mx-0.5 animate-pulse" /> QUEST
        </span>
      </Link>

      <div className="hidden md:flex gap-8 font-headline font-bold tracking-tight text-sm uppercase">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "transition-all duration-300 pb-1 border-b-2 hover:-translate-y-0.5",
              pathname.startsWith(item.href)
                ? "text-primary border-primary drop-shadow-[0_0_8px_rgba(255,0,229,0.8)]"
                : "text-neutral-400 border-transparent hover:text-white"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative text-neutral-400 hover:text-secondary transition-colors hover:scale-110">
          <Bell className="w-5 h-5 md:w-6 md:h-6" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-danger border-2 border-[#050505] animate-pulse" />
        </button>
        <Link href="/settings" className="text-neutral-400 hover:text-secondary transition-colors hover:scale-110">
          <User className="w-5 h-5 md:w-6 md:h-6" />
        </Link>
      </div>
    </header>
  );
}
