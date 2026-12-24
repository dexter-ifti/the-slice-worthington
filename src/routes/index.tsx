import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarCheck,
  FileSignature,
  Globe,
  Pause,
  Play,
  PlusSquare,
  Share,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-bay.jpg";
import { BookBayCta } from "@/components/book-bay-cta";
import { ExternalLink } from "@/components/external-link";
import { HERO_VIDEO_MOBILE_URL, WAIVER_URL, WEBSITE_URL } from "@/lib/links";
import { SiteHeader } from "@/components/site-header";
import { isNativePlatform } from "@/lib/platform";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Slice — Book a Golf Simulator Bay in Worthington" },
      {
        name: "description",
        content:
          "Approachable golf, multisport games, great pizza, and a laid-back vibe in Worthington.",
      },
      { property: "og:title", content: "The Slice — Book a Bay" },
      {
        property: "og:description",
        content:
          "Approachable golf, multisport games, great pizza, and a laid-back vibe in Worthington.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const secondaryLinkClass =
  "flex h-12 touch-manipulation items-center justify-center gap-2 rounded-full border border-border text-sm font-medium text-foreground/75 transition-[transform,color] duration-150 ease-out hover:text-foreground active:scale-[0.97] md:border-white/30 md:text-white/85 md:hover:text-white";

function useInstallHint() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (isNativePlatform()) return;
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/.test(ua);
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    const dismissed = localStorage.getItem("slice-install-dismissed") === "1";
    setShow(isIOS && !standalone && !dismissed);
  }, []);
  const dismiss = () => {
    localStorage.setItem("slice-install-dismissed", "1");
    setShow(false);
  };
  return { show, dismiss };
}

function Home() {
  const { show, dismiss } = useInstallHint();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-background md:bg-black">
      <div className="hero-media relative h-[52dvh] min-h-[22rem] shrink-0 md:absolute md:inset-0 md:h-auto">
        <div className="relative z-10 mx-auto w-full max-w-md px-6 pt-safe">
          <SiteHeader dark />
        </div>
        <video
          ref={videoRef}
          onPlay={() => setVideoPaused(false)}
          onPause={() => setVideoPaused(true)}
          className="hero-video absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={heroImg}
          aria-hidden="true"
        >
          <source src={HERO_VIDEO_MOBILE_URL} type="video/mp4" />
        </video>
        <div className="hero-scrim absolute inset-0" />
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={videoPaused ? "Play background video" : "Pause background video"}
          className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-black/60 text-white motion-reduce:hidden"
        >
          {videoPaused ? (
            <Play aria-hidden className="size-5" />
          ) : (
            <Pause aria-hidden className="size-5" />
          )}
        </button>
      </div>

      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col px-6 pt-8 pb-safe md:min-h-[100dvh] md:pt-0">
        <div className="flex-1 md:block" />

        <section className="animate-rise space-y-4" style={{ animationDelay: "120ms" }}>
          <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground md:text-white">
            Swing.
            <br />
            Smile.
            <br />
            Stay Awhile.
          </h2>
          <p className="max-w-xs text-lg text-foreground/75 md:text-white/85">
            Approachable golf, multisport games, great food, and a laid-back vibe in Worthington.
          </p>
        </section>

        <div className="animate-rise mt-8 space-y-3" style={{ animationDelay: "240ms" }}>
          <BookBayCta />
          <Link to="/plan" className={secondaryLinkClass}>
            <CalendarCheck className="h-4 w-4 shrink-0" /> Plan your visit
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <ExternalLink href={WAIVER_URL} className={secondaryLinkClass}>
              <FileSignature className="h-4 w-4 shrink-0" /> Sign a waiver
            </ExternalLink>
            <ExternalLink href={WEBSITE_URL} className={secondaryLinkClass}>
              <Globe className="h-4 w-4 shrink-0" /> Our website
            </ExternalLink>
          </div>
          <p className="pt-2 text-center text-xs tracking-[0.3em] text-muted-foreground uppercase md:text-white/70">
            Welcome to Approachable Golf ™️
          </p>
        </div>
      </div>

      {show && (
        <div className="fixed inset-x-3 bottom-3 z-10 mx-auto max-w-md rounded-2xl border border-border bg-card/95 p-4 backdrop-blur pb-safe">
          <button
            onClick={dismiss}
            aria-label="Dismiss"
            className="absolute top-3 right-3 text-muted-foreground"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="pr-6 text-sm font-semibold text-card-foreground">
            Add The Slice to your Home Screen
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            Tap <Share className="h-4 w-4 text-primary" /> Share, then
            <PlusSquare className="h-4 w-4 text-primary" /> “Add to Home Screen”.
          </p>
        </div>
      )}
    </main>
  );
}
