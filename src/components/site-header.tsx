import { Link, useLocation } from "@tanstack/react-router";
import {
  Calendar,
  CalendarCheck,
  CalendarDays,
  FileSignature,
  Flag,
  House,
  Info,
  Menu,
  Phone,
  Users,
  X,
} from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.svg";
import logoLight from "@/assets/logo-light.svg";
import { ExternalLink } from "@/components/external-link";
import { getBookingUrl } from "@/lib/booking";
import { WAIVER_URL } from "@/lib/links";
import { addBackHandler, setStatusBarAppearance } from "@/lib/platform";

const items = [
  { label: "Home", to: "/", icon: House },
  { label: "Book a Bay", href: getBookingUrl(), icon: Calendar },
  { label: "Plan Your Visit", to: "/plan", icon: CalendarCheck },
  { label: "Sign a Waiver", href: WAIVER_URL, icon: FileSignature },
  { label: "Our Simulators", to: "/simulators", icon: Flag },
  { label: "Events", to: "/events", icon: CalendarDays },
  { label: "Memberships", to: "/memberships", icon: Users },
  { label: "About Us", to: "/about", icon: Info },
  { label: "Contact", to: "/contact", icon: Phone },
] as const;

export function SiteHeader({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const menuButton = menuButtonRef.current;
    closeButtonRef.current?.focus();
    const removeBackHandler = addBackHandler(() => setOpen(false));
    return () => {
      removeBackHandler();
      menuButton?.focus();
    };
  }, [open]);

  const handleMenuKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  const darkStatusBar = dark && !open;
  useEffect(() => {
    setStatusBarAppearance(darkStatusBar ? "dark" : "light");
  }, [darkStatusBar]);

  return (
    <>
      <header className="relative z-20 flex items-center justify-between pt-safe">
        <Link to="/" aria-label="The Slice home">
          {dark ? (
            <span className="relative block h-20 w-[12.25rem]">
              <img
                src={logo}
                alt="The Slice Worthington"
                className="absolute inset-0 h-full w-auto max-w-none"
              />
              <img
                src={logoLight}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-auto max-w-none"
                style={{ clipPath: "inset(0 0 0 40%)" }}
              />
            </span>
          ) : (
            <img src={logo} alt="The Slice Worthington" className="h-20 w-auto" />
          )}
        </Link>
        <button
          ref={menuButtonRef}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open menu"
          className={`rounded-full p-2 transition-colors hover:text-primary ${dark ? "text-white" : "text-foreground"}`}
        >
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={handleMenuKeys}
          className="menu-panel animate-rise fixed inset-0 z-50 flex flex-col px-6 pt-safe pb-safe"
          style={{ animationDuration: "0.25s" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <img src={logo} alt="The Slice Worthington" className="h-16 w-auto" />
            </div>
            <button
              ref={closeButtonRef}
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="p-2"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="mt-10 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
            {items.map((item) =>
              "href" in item ? (
                <ExternalLink
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex touch-manipulation items-center gap-4 rounded-2xl px-4 py-4 text-lg font-medium transition-transform duration-150 ease-out active:scale-[0.98]"
                >
                  <item.icon className="h-5 w-5" />
                  <span className="flex-1">{item.label}</span>
                  <span aria-hidden>›</span>
                </ExternalLink>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`flex touch-manipulation items-center gap-4 rounded-2xl px-4 py-4 text-lg font-medium transition-transform duration-150 ease-out active:scale-[0.98] ${pathname === item.to ? "menu-item-active" : ""}`}
                  aria-current={pathname === item.to ? "page" : undefined}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="flex-1">{item.label}</span>
                  <span aria-hidden>›</span>
                </Link>
              ),
            )}
          </nav>

          <p className="text-center text-xs tracking-[0.3em] uppercase opacity-60">
            Swing. Smile. Stay Awhile.
          </p>
        </div>
      )}
    </>
  );
}
