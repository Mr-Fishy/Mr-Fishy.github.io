import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  Layers,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import PrimaryLayout from "@/layouts/primary-layout";

export const Route = createFileRoute("/coursework/time/serial-sequence")({
  component: SerialSequencePage,
});

const YOUTUBE_WATCH_URL = "https://www.youtube.com/watch?v=vWyfqCH6Atk";
const YOUTUBE_EMBED_URL = "https://www.youtube.com/embed/vWyfqCH6Atk";

const SHOT_TYPES = [
  {
    name: "Extreme Close Up",
    detail: "Tight framing isolating fine texture and micro-expression.",
  },
  {
    name: "Close Up",
    detail: "Focused subject framing emphasizing emotional presence.",
  },
  {
    name: "Medium Shot",
    detail: "Waist-up framing balancing subject action and environment.",
  },
  {
    name: "Long Shot",
    detail: "Full-body framing within the surrounding dream space.",
  },
  {
    name: "Establishing / Extreme Long Shot",
    detail: "Wide spatial context anchoring the narrative setting.",
  },
  {
    name: "High Angle & Low Angle",
    detail: "Contrasting vertical perspectives shifting power and scale.",
  },
  {
    name: "Cut-In / Detail Shot",
    detail: "Insert frames highlighting specific objects and cues.",
  },
  {
    name: "Bird's Eye View",
    detail: "Overhead vantage flattening geometry and spatial movement.",
  },
  {
    name: "B-Roll",
    detail: "Atmospheric supplemental imagery bridging temporal pacing.",
  },
];

export default function SerialSequencePage() {
  return (
    <PrimaryLayout>
      <div className="space-y-12 animate-in fade-in-50 duration-500 pb-16">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="gap-1.5 -ml-2 text-muted-foreground hover:text-foreground"
          >
            <Link to="/coursework" className="flex gap-1.5 items-center">
              <ArrowLeft className="w-4 h-4" />
              Back to Coursework
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="text-xs h-7 gap-1 text-muted-foreground hover:text-foreground"
            >
              <Link to="/coursework/time/one-minute-sculptures">
                One Minute Sculptures →
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="text-xs h-7 gap-1 text-muted-foreground hover:text-foreground"
            >
              <Link to="/coursework/time/expressive-line">
                Expressive Line →
              </Link>
            </Button>
            <Badge variant="secondary" className="font-mono text-xs">
              ART 1107: Time
            </Badge>
            <Badge variant="outline" className="text-xs">
              Fall 2026
            </Badge>
          </div>
        </div>

        {/* Project Header Banner */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              <Film className="w-3.5 h-3.5" />
              <span>Sequential Moving Image &amp; Sound</span>
            </div>
            <Badge className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20 text-xs font-semibold">
              <Clock className="w-3 h-3 mr-1 inline" />
              Two Distinct Types of Time
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Serial{" "}
            <span className="bg-linear-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
              Sequence
            </span>
          </h1>

          <p className="text-lg sm:text-xl font-medium text-primary/90 max-w-3xl">
            A one-minute dream narrative assembled from 24+ still images,
            stop-motion pacing, and layered sound across contrasting temporal
            rhythms.
          </p>

          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Created for <strong className="text-foreground">ART 1107: Time</strong> at
            Seattle Pacific University. Using shared still photography captured
            across nine distinct camera angles, this piece constructs an
            original timeline sequence exploring how a dream shifts between
            contrasting experiences of time.
          </p>
        </div>

        {/* Video Player Showcase */}
        <section className="space-y-4">
          <Card className="overflow-hidden border-border/80 bg-card/50 shadow-xl">
            <div className="p-4 bg-muted/40 border-b border-border flex items-center justify-between flex-wrap gap-2">
              <div className="space-y-0.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-500">
                  Final Video Deliverable
                </span>
                <h2 className="text-lg font-bold text-foreground">
                  Serial Sequence (YouTube)
                </h2>
              </div>
              <Button variant="outline" size="sm" asChild className="gap-1.5 text-xs h-8">
                <a href={YOUTUBE_WATCH_URL} target="_blank" rel="noreferrer">
                  <ExternalLink className="w-3.5 h-3.5" />
                  Watch on YouTube
                </a>
              </Button>
            </div>

            <div className="bg-neutral-950 p-2 sm:p-6">
              <div className="relative w-full aspect-video max-w-5xl mx-auto rounded-lg overflow-hidden border border-white/10 shadow-2xl">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="Serial Sequence — ART 1107 Time"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </Card>
        </section>

        {/* Core Pillars & Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border/70 bg-card/40 backdrop-blur-xs md:col-span-2 space-y-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Layers className="w-4 h-4 text-primary" />
                Temporal Structure &amp; Sound Design
              </CardTitle>
              <CardDescription>
                Combining still-image pacing, camera perspective, and audio
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <div className="p-4 rounded-lg border border-border/60 bg-muted/30 space-y-1.5">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Clock className="w-4 h-4 text-indigo-500" />
                  <span>Dual Temporal Pacing</span>
                </div>
                <p>
                  Built from a minimum of 24 still frames edited with varying
                  exposure durations to contrast two distinct modes of time
                  within a dream sequence.
                </p>
              </div>

              <div className="p-4 rounded-lg border border-border/60 bg-muted/30 space-y-1.5">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Volume2 className="w-4 h-4 text-cyan-500" />
                  <span>Audio &amp; Motion</span>
                </div>
                <p>
                  Integrates diegetic and added sound alongside stop-motion /
                  brief live-motion elements within a strict 60-second runtime.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/40 backdrop-blur-xs flex flex-col justify-between">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Project Specifications
              </CardTitle>
              <CardDescription>Technical &amp; creative criteria</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Course</span>
                <span className="font-semibold text-foreground">ART 1107: Time</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Term</span>
                <span className="font-semibold text-foreground">Fall 2026</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Runtime</span>
                <span className="font-semibold text-indigo-500">
                  ≤ 1 Minute
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Source Frames</span>
                <span className="font-semibold text-foreground">
                  24+ Still Images
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Camera Coverage</span>
                <span className="font-semibold text-foreground">
                  All 9 Shot Types
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-muted-foreground">Institution</span>
                <span className="font-semibold text-foreground">
                  Seattle Pacific Univ.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 9 Shot Types Grid */}
        <section className="space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              9 Camera Angles &amp; Shot Types
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Every framing perspective incorporated into the final sequence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SHOT_TYPES.map((shot, idx) => (
              <div
                key={shot.name}
                className="p-4 rounded-xl border border-border/60 bg-card/30 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-indigo-500">
                    Shot {String(idx + 1).padStart(2, "0")}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {shot.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {shot.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Navigation to other Coursework */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Button variant="outline" size="sm" asChild className="gap-2">
            <Link to="/coursework">
              <ArrowLeft className="w-4 h-4" />
              All Academic Projects
            </Link>
          </Button>

          <Button variant="secondary" size="sm" asChild className="gap-2">
            <Link to="/coursework/time/one-minute-sculptures">
              <Film className="w-4 h-4" />
              Previous: One Minute Sculptures →
            </Link>
          </Button>
        </div>
      </div>
    </PrimaryLayout>
  );
}
