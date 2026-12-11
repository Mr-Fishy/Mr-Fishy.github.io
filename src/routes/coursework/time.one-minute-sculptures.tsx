import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Film,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Palette,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PrimaryLayout from "@/layouts/primary-layout";

export const Route = createFileRoute("/coursework/time/one-minute-sculptures")({
  component: OneMinuteSculpturesPage,
});

const TRUTHS_OBSERVED = [
  "Nothing is ever stable.",
  "Time is a finite currency.",
  "Structure builds consistency, but chaos builds creativity.",
];

const COMMUNITY_VALUES = [
  "Shared weight or burdens are always lighter.",
  "Curiosity enables connection and discovery.",
  "Authenticity invites vulnerability.",
];

const HUMAN_PERPLEXITIES = [
  "People will contort themselves to meet unspoken expectations of strangers.",
  "People prioritize familiarity over comfort, often at a cost.",
  "People often care more about how people across the globe see them over the people they see every day.",
];

const GESTURE_STUDIES = [
  {
    word: "Stable",
    accent: "text-amber-500",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    gestures: [
      "Standing on tiptoes while holding a full glass of water at arm's length.",
      "Leaning back on a chair just far enough to balance on its two rear legs without tipping.",
      "Standing on one foot while balancing a long everyday object vertically on the palm of one hand (such as a broom or ruler).",
    ],
  },
  {
    word: "Vulnerable",
    accent: "text-rose-500",
    badgeClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    gestures: [
      "Standing in the center of a room with arms stretched wide, palms facing forward, chin up, and eyes closed.",
      "Kneeling on the floor and holding a fragile everyday object out in front.",
      "Sitting upright in a chair with hands clasped behind the backrest, leaving the chest and face completely unguarded.",
    ],
  },
  {
    word: "Contort",
    accent: "text-indigo-500",
    badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    gestures: [
      "Folding your body to fit inside the negative space underneath a standard desk or table.",
      "Keeping both feet planted firmly forward while twisting your body to stare at a single point behind you.",
      "Pressing your body into a 90-degree corner to force yourself to conform to the architecture.",
    ],
  },
];

export default function OneMinuteSculpturesPage() {
  const [ideationTab, setIdeationTab] = useState<"gestures" | "truths">("gestures");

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
              <Link to="/coursework/time/photo-montage">
                Photo Montage →
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="text-xs h-7 gap-1 text-muted-foreground hover:text-foreground"
            >
              <Link to="/coursework/time/serial-sequence">
                Serial Sequence →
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
              <Compass className="w-3.5 h-3.5" />
              <span>Performance Art &amp; Bodily Sculpture</span>
            </div>
            <Badge className="bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20 text-xs font-semibold">
              <Clock className="w-3 h-3 mr-1 inline" />
              60-Second Ephemeral Form
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            One Minute{" "}
            <span className="bg-linear-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              Sculptures
            </span>
          </h1>

          <p className="text-lg sm:text-xl font-medium text-primary/90 max-w-3xl">
            Poetic bodily representations combining subject, site, and everyday
            objects to materialize personal ethical stances and lived truths.
          </p>

          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Created for <strong className="text-foreground">ART 1107: Time</strong> at
            Seattle Pacific University. Drawing inspiration from performance art
            traditions, this two-part study translates abstract truths about
            burden, fragility, and self-protection into brief physical acts held
            for a single minute.
          </p>
        </div>

        {/* Realized Sculptures: Part 1 & Part 2 */}
        <section className="space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-2xl font-bold tracking-tight">
              Realized Sculptures
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Two complementary works pairing human gesture, site, and everyday props.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Part 1: Overburdened */}
            <Card className="border-border/70 bg-card/40 backdrop-blur-xs flex flex-col justify-between">
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="font-mono text-[11px] uppercase tracking-wider"
                  >
                    Part 1 • Instructional Performance
                  </Badge>
                  <Badge variant="outline" className="text-[11px] gap-1">
                    <MapPin className="w-3 h-3" />
                    Art Department
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  "Overburdened"
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Drawn instruction card &amp; staged props (heavy backpack, cup)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <div className="p-4 rounded-lg bg-muted/40 border border-border/60 space-y-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary block">
                    The Action
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90">
                    The participant puts on a heavy backpack worn on their front,
                    leans forward to balance a cup on the back of their neck, and
                    reaches an arm outward for help.
                  </p>
                </div>
                <p>
                  The act confronts the persistent burdens of life and the
                  precarious equilibrium the cup insists upon—representing the
                  actor&apos;s own life held in tension. As the seconds pass, the
                  front-loaded backpack pulls steadily downward, embodying how
                  accumulated weight compounds over time and how difficult it is
                  to receive help when no external hand can truly carry the load.
                </p>
              </CardContent>
            </Card>

            {/* Part 2: Kitchen Floor / Blanket */}
            <Card className="border-border/70 bg-card/40 backdrop-blur-xs flex flex-col justify-between">
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="font-mono text-[11px] uppercase tracking-wider"
                  >
                    Part 2 • Photographic Representation
                  </Badge>
                  <Badge variant="outline" className="text-[11px] gap-1">
                    <Camera className="w-3 h-3" />
                    Kitchen Floor
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  Shielded
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Photographic documentation of a solitary domestic gesture
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <div className="p-4 rounded-lg bg-muted/40 border border-border/60 space-y-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-rose-500 block">
                    The Action
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90">
                    Curled tightly into a ball on the kitchen floor, covered with
                    a thin blanket while leaving only my hands exposed to the
                    camera.
                  </p>
                </div>
                <p>
                  This sculpture examines the impulse to shield oneself from the
                  outside world—yet the blanket is thin, making the barrier
                  incomplete and porous. Staging the act on the kitchen floor
                  anchors it in a space of simultaneous joy and frustration: a
                  surface never quite feeling clean, yet endlessly demanding the
                  effort to make it so.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Documentation Gallery */}
        <section className="space-y-6">
          <div className="border-b border-border pb-3">
            <h2 className="text-2xl font-bold tracking-tight">
              Documentation &amp; Artifacts
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Instructional drawing, Art Department activation, and kitchen-floor
              photographic documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="overflow-hidden border-border/80 bg-card/50 shadow-md flex flex-col justify-between">
              <div>
                <div className="p-3.5 bg-muted/40 border-b border-border flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
                    Part 1 • Instructions
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Drawn Score
                  </Badge>
                </div>
                <div className="bg-neutral-950 p-3 flex items-center justify-center aspect-square">
                  <img
                    src="/time/one-minute-final-instructions.jpg"
                    alt="Drawn instruction sheet for Overburdened: wear the backpack on your front, balance a cup on the back of your neck, reach out for help"
                    className="w-full h-full object-contain rounded"
                  />
                </div>
              </div>
              <CardContent className="p-4 border-t border-border/60 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>&quot;Overburdened&quot; instruction card</span>
                <a
                  href="/time/one-minute-final-instructions.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline shrink-0 font-semibold"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  Full
                </a>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-border/80 bg-card/50 shadow-md flex flex-col justify-between">
              <div>
                <div className="p-3.5 bg-muted/40 border-b border-border flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-500">
                    Part 1 • Activation
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Art Dept
                  </Badge>
                </div>
                <div className="bg-neutral-950 p-3 flex items-center justify-center aspect-square">
                  <img
                    src="/time/one-minute-final-active.jpg"
                    alt="Participant activating Overburdened in the Art Department with a front-worn backpack, red cup balanced on the neck, and outstretched hand"
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>
              <CardContent className="p-4 border-t border-border/60 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>Activated sculpture in Art Dept</span>
                <a
                  href="/time/one-minute-final-active.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline shrink-0 font-semibold"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  Full
                </a>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-border/80 bg-card/50 shadow-md flex flex-col justify-between">
              <div>
                <div className="p-3.5 bg-muted/40 border-b border-border flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-rose-500">
                    Part 2 • Performance
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Kitchen Floor
                  </Badge>
                </div>
                <div className="bg-neutral-950 p-3 flex items-center justify-center aspect-square">
                  <img
                    src="/time/one-minute-performance.jpg"
                    alt="Curled under a thin teal blanket on a tiled kitchen floor with both hands exposed"
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>
              <CardContent className="p-4 border-t border-border/60 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>Shielded on the kitchen floor</span>
                <a
                  href="/time/one-minute-performance.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline shrink-0 font-semibold"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  Full
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Final Artist Statement & Project Specs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border/70 bg-card/40 backdrop-blur-xs md:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Palette className="w-4 h-4 text-primary" />
                Artist Statement: Embodying Ethical Stances
              </CardTitle>
              <CardDescription>
                How physical gestures hold instability, vulnerability, and shared weight
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5 text-sm text-muted-foreground leading-relaxed">
              <p>
                Both sculptures grew out of a shared premise:{" "}
                <strong className="text-foreground">
                  nothing is ever stable, and authenticity invites vulnerability
                </strong>
                . Rather than illustrating those ideas literally, each piece
                places the body into an unsustainable posture where effort,
                balance, and exposure become visible within sixty seconds.
              </p>
              <p>
                In <strong className="text-foreground">"Overburdened"</strong>,
                the gesture externalizes the truth that shared weight is lighter,
                while questioning what happens when help is needed but cannot
                fully arrive. Balancing the cup on the neck forces stillness
                inside strain—the body contorts to protect what is fragile even
                as gravity pulls on the pack.
              </p>
              <p>
                In the{" "}
                <strong className="text-foreground">kitchen floor</strong>{" "}
                sculpture, curling under a thin blanket turns self-protection
                into a visible contradiction. Covering the body suggests retreat,
                yet the revealed hands and thin fabric admit that complete
                insulation is impossible. Together, the two works frame time not
                as neutral duration, but as pressure acting on human posture.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/40 backdrop-blur-xs flex flex-col justify-between">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Project Specifications
              </CardTitle>
              <CardDescription>Course context and deliverables</CardDescription>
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
                <span className="text-muted-foreground">Medium</span>
                <span className="font-semibold text-rose-500">
                  Performance &amp; Photo
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Part 1 Site</span>
                <span className="font-semibold text-foreground">
                  SPU Art Department
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Part 2 Site</span>
                <span className="font-semibold text-foreground">
                  Kitchen Floor
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">Core Themes</span>
                <span className="font-semibold text-foreground">
                  Stable, Vulnerable, Contort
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

        {/* Ideation & Gesture Studies */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Ideation &amp; Gesture Studies
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Foundational ethical stances, community observations, and nine
                exploratory bodily gestures.
              </p>
            </div>

            <Tabs
              value={ideationTab}
              onValueChange={(v) => setIdeationTab(v as "gestures" | "truths")}
              className="w-auto"
            >
              <TabsList className="bg-muted/70">
                <TabsTrigger value="gestures" className="text-xs">
                  9 Symbolic Gestures
                </TabsTrigger>
                <TabsTrigger value="truths" className="text-xs">
                  Truths &amp; Observations
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {ideationTab === "gestures" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GESTURE_STUDIES.map((group) => (
                <Card
                  key={group.word}
                  className="border-border/70 bg-card/40 backdrop-blur-xs"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge className={`text-xs font-semibold ${group.badgeClass}`}>
                        Keyword
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        3 Gestures
                      </span>
                    </div>
                    <CardTitle className={`text-xl font-bold ${group.accent}`}>
                      {group.word}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {group.gestures.map((gesture) => (
                        <li key={gesture} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{gesture}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-border/70 bg-card/40 backdrop-blur-xs">
                <CardHeader className="pb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-1">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <CardTitle className="text-base font-bold">
                    Truths Held &amp; Observed
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Personal observations on time and structure
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-muted-foreground list-decimal list-inside leading-relaxed">
                    {TRUTHS_OBSERVED.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card className="border-border/70 bg-card/40 backdrop-blur-xs">
                <CardHeader className="pb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-1">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <CardTitle className="text-base font-bold">
                    Community &amp; Culture Values
                  </CardTitle>
                  <CardDescription className="text-xs">
                    What sustains human connection
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-muted-foreground list-decimal list-inside leading-relaxed">
                    {COMMUNITY_VALUES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card className="border-border/70 bg-card/40 backdrop-blur-xs">
                <CardHeader className="pb-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center mb-1">
                    <Eye className="w-4 h-4" />
                  </div>
                  <CardTitle className="text-base font-bold">
                    Perplexities of Human Nature
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Tensions in how people relate and perform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-muted-foreground list-decimal list-inside leading-relaxed">
                    {HUMAN_PERPLEXITIES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>
          )}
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
            <Link to="/coursework/time/serial-sequence">
              <Film className="w-4 h-4" />
              Next: Serial Sequence Project →
            </Link>
          </Button>
        </div>
      </div>
    </PrimaryLayout>
  );
}
