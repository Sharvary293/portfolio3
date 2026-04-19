import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/sharvary-portrait.jpeg";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  GraduationCap,
  Code2,
  Wrench,
  Heart,
  Rocket,
  Trophy,
  Mail,
  Phone,
  Github,
  Linkedin,
  ArrowDown,
  Palette,
  Lightbulb,
  Users,
  Brain,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sharvary Datarkar — ENTC Student & Creative Thinker" },
      {
        name: "description",
        content:
          "Portfolio of Sharvary Datarkar — Electronics & Telecommunication Engineering student, creative thinker, and problem solver.",
      },
      { property: "og:title", content: "Sharvary Datarkar — Portfolio" },
      {
        property: "og:description",
        content:
          "Creative ENTC student passionate about building practical solutions through engineering and design.",
      },
    ],
  }),
  component: Portfolio,
});

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

function Portfolio() {
  return (
    <div className="min-h-screen text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Achievements />
      <Interests />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-white/5">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-bold text-lg">
          <span className="text-gradient">Sharvary</span>
          <span className="text-foreground">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button asChild size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
          <a href="#contact">Let's Talk</a>
        </Button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-20 -left-20 w-[420px] h-[420px] rounded-full bg-primary/30 blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up space-y-6">
          <Badge className="bg-primary/10 text-primary border border-primary/30 hover:bg-primary/15">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            First-Year B.Tech ENTC
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05]">
            Hi, I'm{" "}
            <span className="text-gradient">Sharvary Datarkar</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Electronics & Telecommunication Engineering Student · Creative Thinker · Problem Solver
          </p>
          <p className="text-base text-muted-foreground/90 max-w-xl">
            I build practical solutions and express creativity through design and innovation —
            blending circuits with art to craft work that matters.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 glow">
              <a href="#projects">
                <Rocket className="w-4 h-4 mr-2" />
                View My Work
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent/40 text-accent hover:bg-accent/10 hover:text-accent">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative flex justify-center md:justify-end animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute -inset-6 bg-gradient-primary rounded-[2.5rem] blur-2xl opacity-50 animate-pulse-glow" />
            {/* Cyan accent corner */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/30 rounded-full blur-2xl" />
            {/* Image frame */}
            <div className="relative rounded-[2rem] overflow-hidden ring-glow animate-float bg-card">
              <img
                src={portrait}
                alt="Sharvary Datarkar"
                className="w-[280px] sm:w-[340px] md:w-[380px] h-auto object-cover"
                loading="eager"
              />
              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 card-elevated rounded-xl px-4 py-3 flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              <span className="text-foreground font-medium">Available to collaborate</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pb-8">
        <a href="#about" className="text-muted-foreground hover:text-accent transition-colors animate-float">
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-14 max-w-2xl mx-auto">
      <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-3">{title}</h2>
      {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function About() {
  const pillars = [
    { icon: Palette, title: "Creative Soul", text: "Art is my joy — design fuels my engineering thinking." },
    { icon: Lightbulb, title: "1% Better Daily", text: "Small consistent improvements compound into big wins." },
    { icon: Heart, title: "Building My Dream", text: "Working toward a life I'm proud of, one project at a time." },
  ];
  return (
    <section id="about" className="relative py-20 px-6">
      {/* Animated blob behind pillars */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-primary/10 blur-3xl animate-blob" />
      </div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="About Me" title="Curious mind, creative heart" />
        <Card className="card-elevated p-8 md:p-10 mb-10">
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm currently pursuing my B.Tech in{" "}
            <span className="text-foreground font-medium">Electronics & Telecommunication Engineering</span>{" "}
            at MIT Academy of Engineering, Alandi, Pune. I completed my 12th from Global Public School
            and Junior College, Nashik, securing{" "}
            <span className="text-accent font-medium">93.73 percentile in MHT CET</span>. I love hands-on
            projects and creative design — I believe in combining technical knowledge with creativity to
            build meaningful solutions.
          </p>
        </Card>

        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p) => (
            <Card key={p.title} className="card-elevated p-6 hover:-translate-y-1 transition-transform duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <p.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const items = [
    { year: "2025 — Present", title: "B.Tech (ENTC)", place: "MIT Academy of Engineering, Alandi, Pune", note: "First Year" },
    { year: "2025", title: "12th HSC", place: "Global Public School & Jr. College, Nashik", note: "MHT CET: 93.73 percentile" },
    { year: "Earlier", title: "School", place: "Vidya Prabodhini Prashala, Nashik", note: "Foundation years" },
  ];
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Journey" title="Education Timeline" subtitle="A path of growth, learning, and ambition." />
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
          <div className="space-y-10">
            {items.map((it, i) => (
              <div key={it.title} className={`relative md:grid md:grid-cols-2 md:gap-10 items-center ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-gradient-primary glow ring-4 ring-background" />
                <Card className="card-elevated p-6 ml-12 md:ml-0 md:mr-12 hover:-translate-y-1 transition-transform">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="w-4 h-4 text-accent" />
                    <span className="text-xs text-accent font-medium tracking-wider uppercase">{it.year}</span>
                  </div>
                  <h3 className="font-semibold text-lg">{it.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{it.place}</p>
                  <p className="text-xs text-muted-foreground/70 mt-2">{it.note}</p>
                </Card>
                <div className="hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    { icon: Code2, title: "Technical", items: ["HTML", "CSS", "JavaScript (basic)", "Python (fundamentals)", "Electronics & Circuit Design"] },
    { icon: Wrench, title: "Tools", items: ["VS Code", "GitHub", "Tinkercad"] },
    { icon: Brain, title: "Soft Skills", items: ["Creativity", "Problem Solving", "Teamwork"] },
  ];
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="What I Do" title="Skills & Toolbox" />
        <div className="grid md:grid-cols-3 gap-5">
          {groups.map((g) => (
            <Card key={g.title} className="card-elevated p-6 hover:-translate-y-1 transition-transform">
              <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                <g.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-3">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <Badge key={i} variant="outline" className="border-white/10 bg-white/5 text-muted-foreground">
                    {i}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    { title: "Hand Sanitizer Dispenser", desc: "A practical contactless sanitization device using simple electronics and automation." },
    { title: "Smart Foldable Table", desc: "A space-saving foldable table doubling as aesthetic wall decor — function meets design." },
    { title: "EV Solution for Women Farmers", desc: "A conceptual electric-vehicle solution to improve mobility and efficiency for rural women farmers." },
    { title: "Posture Correction Device", desc: "A wearable system using sensors to detect incorrect posture and gently alert the user." },
  ];
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Projects" title="Things I've Built" subtitle="Hands-on work blending engineering, design, and curiosity." />
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Card key={p.title} className="card-elevated p-6 hover:-translate-y-1 hover:glow transition-all duration-300 group">
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-mono text-accent">0{i + 1}</span>
                <Rocket className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-gradient transition-all">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  const items = [
    "93.73 percentile in MHT CET 2025",
    "AIR 9 — Kshitij Aeromodelling Competition (Team of 3)",
    "NASSCOM Certification",
    "Cisco Python Essentials Certificate",
    "Anthropic Certificate",
    "Silver Medal — Mathematics Olympiad",
    "Winner — Multiple Art Competitions",
  ];
  return (
    <section id="achievements" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Milestones" title="Achievements" />
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((it) => (
            <Card key={it} className="card-elevated p-5 flex items-start gap-3 hover:-translate-y-0.5 transition-transform">
              <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <Trophy className="w-4 h-4 text-primary-foreground" />
              </div>
              <p className="text-sm text-foreground/90 pt-1.5">{it}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Interests() {
  const items = [
    { icon: Palette, label: "Art & Creative Design" },
    { icon: Code2, label: "Electronics Projects" },
    { icon: Lightbulb, label: "Innovative Product Design" },
    { icon: Brain, label: "Problem Solving" },
  ];
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Beyond Code" title="Interests" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((i) => (
            <Card key={i.label} className="card-elevated p-6 text-center hover:-translate-y-1 transition-transform group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <i.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <p className="text-sm font-medium">{i.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { icon: Mail, label: "sharvarydatarkar293@gmail.com", href: "mailto:sharvarydatarkar293@gmail.com" },
    { icon: Phone, label: "+91 97306 *****", href: "#" },
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
  ];
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Say Hello" title="Let's Build Something" subtitle="Open to collaborations, internships, and creative conversations." />
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="card-elevated p-7">
            <h3 className="font-semibold mb-5 flex items-center gap-2">
              <Users className="w-4 h-4 text-accent" /> Reach me at
            </h3>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
                      <l.icon className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-sm text-foreground/90 group-hover:text-accent transition-colors">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="card-elevated p-7">
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Thanks! I'll get back to you soon."); }}>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required placeholder="Your name" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="you@example.com" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required rows={4} placeholder="Tell me about your idea..." className="bg-white/5 border-white/10" />
              </div>
              <Button type="submit" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 glow">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-5xl mx-auto text-center text-sm text-muted-foreground">
        © 2026 Sharvary Datarkar · Designed with <Heart className="inline w-3.5 h-3.5 text-accent" /> & curiosity.
      </div>
    </footer>
  );
}
