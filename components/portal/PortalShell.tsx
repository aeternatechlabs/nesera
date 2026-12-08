"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession, type Role } from "@/lib/auth";
import { Logo } from "@/components/Logo";

const noopSubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

type NavItem = { href: string; label: string; icon: string; roles: Role[] };

const ICONS: Record<string, string> = {
  home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  courses: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7M8 11h7",
  curriculum: "M5 4h14M5 9h14M5 14h9M5 19h6M17 15l2 2 3-4",
  calendar: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4",
  enquiry: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  fico: "M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 12h3M13 12h3M8 16h3M13 16h3",
};

const NAV: NavItem[] = [
  { href: "/portal", label: "Dashboard", icon: "home", roles: ["student", "staff"] },
  { href: "/portal/courses", label: "Courses", icon: "courses", roles: ["student", "staff"] },
  { href: "/portal/curriculum", label: "My curriculum", icon: "curriculum", roles: ["student"] },
  { href: "/portal/calendar", label: "Calendar", icon: "calendar", roles: ["student", "staff"] },
  { href: "/portal/enquiries", label: "Enquiry", icon: "enquiry", roles: ["student", "staff"] },
  { href: "/fico", label: "FICO lab", icon: "fico", roles: ["staff"] },
];

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const session = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (hydrated && !session) router.replace("/login");
  }, [hydrated, session, router]);

  if (!hydrated || !session) {
    return (
      <div className="grid min-h-screen place-items-center" role="status" aria-live="polite">
        <p className="text-mute">Loading your portal…</p>
      </div>
    );
  }

  const items = NAV.filter((n) => n.roles.includes(session.role)).map((n) =>
    n.href === "/portal/enquiries" && session.role === "staff" ? { ...n, label: "Enquiries" } : n,
  );

  const isActive = (href: string) =>
    href === "/portal" ? pathname === "/portal" : pathname.startsWith(href);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16.5rem_1fr]">
      {/* Desktop sidebar */}
      <aside className="no-print hidden bg-navy px-4 py-6 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="px-2">
          <Logo href="/portal" inverse />
        </div>
        <nav aria-label="Portal" className="mt-10 flex flex-1 flex-col gap-1">
          {items.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                isActive(n.href) ? "bg-white/15 text-white" : "text-sky-soft hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon name={n.icon} />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 border-t border-white/20 pt-4 space-y-1">
          <p className="px-3 text-xs text-sky-soft truncate">{session.name}</p>
          <button
            type="button"
            onClick={() => { signOut(); router.replace("/login"); }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-sky-soft hover:bg-white/10 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-navy px-4 py-3 text-white lg:hidden">
        <Logo href="/portal" inverse />
        <nav aria-label="Portal mobile" className="flex items-center gap-1">
          {items.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-label={n.label}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`rounded-lg p-2 transition-colors ${isActive(n.href) ? "bg-white/15" : "hover:bg-white/10"}`}
            >
              <Icon name={n.icon} className="size-5" />
            </Link>
          ))}
        </nav>
      </div>

      {/* Page content */}
      <main className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}
