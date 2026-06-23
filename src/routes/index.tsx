import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/hero-bg.jpg";
import caseStudyImg from "@/assets/case-study.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WebZee Solutions — Premium Web, Mobile, UI/UX & Marketing" },
      { name: "description", content: "We design and engineer future-proof digital products. Web Apps, Mobile Apps, UI/UX Design, and Digital Marketing for ambitious brands." },
      { property: "og:title", content: "WebZee Solutions — Premium Digital Agency" },
      { property: "og:description", content: "Web Apps, Mobile Apps, UI/UX Design, and Digital Marketing." },
    ],
  }),
  component: Index,
});

const services = [
  {
    tag: "01 / Engineering",
    title: "Web Applications",
    desc: "High-performance, scalable web systems built with React, Next.js, and robust cloud architectures designed to handle millions of users.",
    bullets: [
      "Enterprise Dashboards & Portals",
      "Custom SaaS Development",
      "API & Microservice Architecture",
      "Performance & Core Web Vitals",
    ],
  },
  {
    tag: "02 / Mobility",
    title: "Mobile Applications",
    desc: "Native and cross-platform mobile experiences that feel seamless — built for performance, retention, and App Store visibility.",
    bullets: [
      "iOS & Android Native",
      "Flutter & React Native",
      "Offline-first Architectures",
      "App Store Optimization",
    ],
  },
  {
    tag: "03 / Visual",
    title: "UI / UX Design",
    desc: "User-centric interfaces that blend aesthetic beauty with functional clarity. We design for the human behind the screen.",
    bullets: [
      "User Research & Strategy",
      "Interactive Prototyping",
      "Scalable Design Systems",
      "Usability & A/B Testing",
    ],
  },
  {
    tag: "04 / Growth",
    title: "Digital Marketing",
    desc: "Performance-led marketing that scales your brand through data-driven SEO, SEM, and conversion-focused content strategies.",
    bullets: [
      "Technical & On-page SEO",
      "Paid Acquisition (SEM / Social)",
      "Conversion Rate Optimization",
      "Content & Email Automation",
    ],
  },
];

const works = [
  {
    tag: "Fintech / Web Platform",
    title: "Veloce Capital",
    desc: "An institutional-grade investor dashboard with real-time portfolio analytics, scenario modeling, and white-glove onboarding.",
    metrics: [
      { v: "3.4x", l: "AUM Growth" },
      { v: "14wks", l: "To Launch" },
      { v: "98", l: "Lighthouse" },
    ],
    accent: "from-accent/40 via-accent-2/30 to-transparent",
    year: "2024",
  },
  {
    tag: "Health / Mobile App",
    title: "Pulse Wellness",
    desc: "A cross-platform wellness companion blending biometric sync, habit coaching, and a premium content library — featured on the App Store.",
    metrics: [
      { v: "250k+", l: "Downloads" },
      { v: "4.9★", l: "App Rating" },
      { v: "62%", l: "D30 Retention" },
    ],
    accent: "from-accent-2/40 via-accent/20 to-transparent",
    year: "2024",
  },
  {
    tag: "E-commerce / UI-UX",
    title: "Maison Noir",
    desc: "A luxury fashion storefront — bespoke design system, editorial product stories, and a frictionless checkout engineered for conversion.",
    metrics: [
      { v: "+187%", l: "Conv. Rate" },
      { v: "1.2s", l: "LCP" },
      { v: "42%", l: "AOV Lift" },
    ],
    accent: "from-accent/40 via-accent-2/30 to-transparent",
    year: "2023",
  },
  {
    tag: "SaaS / Growth Marketing",
    title: "Northwind OS",
    desc: "A full-funnel growth engagement — SEO foundation, paid acquisition, and lifecycle automation — scaled a B2B SaaS from seed to Series A.",
    metrics: [
      { v: "8.6x", l: "Organic Traffic" },
      { v: "−41%", l: "CAC" },
      { v: "$12M", l: "Pipeline" },
    ],
    accent: "from-accent-2/40 via-accent/20 to-transparent",
    year: "2023",
  },
];

const process = [
  { n: "01", t: "Discover", d: "We immerse in your business — goals, users, technical landscape, competitors." },
  { n: "02", t: "Define", d: "We translate findings into a sharp product strategy and roadmap." },
  { n: "03", t: "Design", d: "High-fidelity design systems with prototypes validated against real users." },
  { n: "04", t: "Develop", d: "Clean, modular, well-tested code shipped in continuous iterations." },
  { n: "05", t: "Deploy", d: "Launch, monitor, iterate — growth marketing built into the rollout." },
];

const stats = [
  { v: "120+", l: "Products Shipped" },
  { v: "48", l: "Active Clients" },
  { v: "14", l: "Countries Served" },
  { v: "98%", l: "Client Retention" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Works />
      <WhyUs />
      <Process />
      <Stats />
      <Testimonial />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-background/70 backdrop-blur-xl border-b border-line">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-heading font-bold tracking-tighter text-xl">
          WEB<span className="text-accent">ZEE</span>
        </a>
        <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#works" className="hover:text-foreground transition-colors">Works</a>
          <a href="#why" className="hover:text-foreground transition-colors">Why Us</a>
          <a href="#process" className="hover:text-foreground transition-colors">Process</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
        <a href="#contact" className="px-4 py-2 bg-foreground text-background text-sm font-semibold rounded-full hover:bg-accent hover:text-white transition-colors">
          Start a Project
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header id="top" className="relative pt-40 pb-32 px-6 lg:px-8 overflow-hidden">
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1600}
        height={1200}
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
      />
      <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/70 to-background pointer-events-none" />
      <div className="relative max-w-7xl mx-auto text-center">
        <span className="inline-block px-4 py-1.5 mb-8 rounded-full border border-line-strong text-[10px] uppercase tracking-[0.2em] text-accent font-bold bg-accent/5 animate-fade-up">
          Next-Gen Digital Solutions
        </span>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.9] mb-8 animate-fade-up [animation-delay:100ms]">
          WE BUILD <br />
          <span className="text-gradient-accent italic">FUTURE-PROOF</span> <br />
          DIGITAL PRODUCTS.
        </h1>
        <p className="max-w-xl mx-auto text-muted-foreground text-base md:text-lg leading-relaxed animate-fade-up [animation-delay:200ms]">
          WebZee Solutions merges cutting-edge engineering with high-end design — delivering premium web, mobile, and marketing experiences for the brands shaping tomorrow.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4 animate-fade-up [animation-delay:300ms]">
          <a href="#contact" className="inline-flex items-center gap-3 px-6 py-3 bg-accent text-white font-semibold rounded-full hover:scale-105 transition-transform shadow-glow">
            Start a Project
            <span aria-hidden>→</span>
          </a>
          <a href="#services" className="px-6 py-3 border border-line-strong rounded-full text-sm font-semibold hover:bg-surface transition-colors">
            Explore Services
          </a>
        </div>
      </div>
    </header>
  );
}

function Marquee() {
  const items = ["React", "Next.js", "Swift", "Kotlin", "Flutter", "Node.js", "Figma", "GA4", "AWS", "GraphQL", "Webflow", "PostgreSQL"];
  return (
    <div className="border-y border-line py-6 overflow-hidden bg-surface/40">
      <div className="flex gap-12 whitespace-nowrap justify-center flex-wrap text-muted-foreground/60 text-sm font-mono uppercase tracking-widest px-6">
        {items.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="px-6 lg:px-8 py-32 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold">/ What we do</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-4 tracking-tight">Our Core Expertise</h2>
            <p className="text-muted-foreground">
              Four disciplines, one premium standard. Tailored digital strategies designed for high-growth enterprises and ambitious startups.
            </p>
          </div>
          <div className="text-accent font-mono text-xs tracking-widest uppercase">01 — 04</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-2xl overflow-hidden">
          {services.map((s) => (
            <article
              key={s.title}
              className="bg-surface p-10 lg:p-12 group hover:bg-background transition-colors relative"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70 block mb-8">
                {s.tag}
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4 group-hover:text-accent transition-colors">
                {s.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">{s.desc}</p>
              <ul className="space-y-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground/90 transition-colors">
                    <span className="size-1.5 rounded-full bg-accent shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="px-6 lg:px-8 py-32 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-6 bg-accent/20 blur-3xl rounded-full pointer-events-none" />
          <img
            src={caseStudyImg}
            alt="Premium product case study preview"
            width={1000}
            height={1200}
            loading="lazy"
            className="relative w-full aspect-[4/5] object-cover rounded-3xl border border-line-strong"
          />
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold">/ Why WebZee</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight my-6 tracking-tight">
            Why leading <span className="italic text-gradient-accent">brands</span> choose us.
          </h2>
          <p className="text-muted-foreground mb-12 max-w-md">
            We don't ship templates. Every engagement is led by senior practitioners who care about craft, conversion, and the long-term life of your product.
          </p>
          <div className="space-y-10">
            {[
              { n: "01", t: "Premium Quality Code", d: "Clean, documented, performance-tuned codebases built to outlast the trend cycle." },
              { n: "02", t: "Data-Backed Creativity", d: "Every design decision is rooted in user behavior, analytics, and conversion psychology." },
              { n: "03", t: "End-to-End Delivery", d: "From discovery to post-launch marketing — one accountable partner for the full product lifecycle." },
            ].map((it) => (
              <div key={it.n} className="flex gap-6 border-t border-line pt-6">
                <div className="text-accent font-heading text-3xl font-bold tabular-nums">{it.n}</div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">{it.t}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">{it.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="px-6 lg:px-8 py-32 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold">/ Our Process</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 tracking-tight">
            A proven, transparent <span className="italic">workflow</span>.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-line-strong border border-line-strong rounded-2xl overflow-hidden">
          {process.map((p) => (
            <div key={p.n} className="bg-surface p-8 hover:bg-background transition-colors">
              <div className="font-mono text-xs text-accent mb-6 tracking-widest">{p.n}</div>
              <h3 className="font-heading text-xl font-bold mb-3">{p.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="px-6 lg:px-8 py-24 border-y border-line">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        {stats.map((s) => (
          <div key={s.l}>
            <div className="font-heading text-5xl md:text-6xl font-extrabold tracking-tight text-gradient-accent mb-2">
              {s.v}
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="px-6 lg:px-8 py-32 max-w-4xl mx-auto text-center">
      <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold">/ Client Voice</span>
      <blockquote className="font-heading text-2xl md:text-4xl font-semibold leading-snug mt-8 tracking-tight">
        &ldquo;WebZee felt less like a vendor and more like our in-house product team. They shipped a flagship platform in 14 weeks — and the design alone changed how investors saw us.&rdquo;
      </blockquote>
      <div className="mt-10 flex flex-col items-center gap-1">
        <div className="size-12 rounded-full bg-linear-to-br from-accent to-accent-2" />
        <div className="mt-3 font-semibold">Aarav Mehta</div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">CEO, Veloce Capital</div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl border border-line-strong bg-surface p-12 md:p-20 text-center">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-[600px] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative">
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            READY TO <span className="text-gradient-accent">SCALE</span>?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10">
            Tell us about your product, your audience, and your ambition. We'll come back within 24 hours with how we'd approach it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:hello@webzee.solutions" className="inline-flex items-center gap-3 px-7 py-4 bg-foreground text-background font-semibold rounded-full hover:bg-accent hover:text-white transition-colors">
              hello@webzee.solutions
              <span aria-hidden>→</span>
            </a>
            <a href="#" className="px-7 py-4 border border-line-strong rounded-full text-sm font-semibold hover:bg-background transition-colors">
              Book a 30-min Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="px-6 lg:px-8 py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold">/ Selected works</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-4 tracking-tight">
              Recent <span className="italic text-gradient-accent">case studies</span>.
            </h2>
            <p className="text-muted-foreground">
              A glimpse into the products, platforms and brands we've shaped — engineered for measurable impact.
            </p>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all">
            Discuss your project <span aria-hidden>→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {works.map((w, i) => (
            <article
              key={w.title}
              className="group relative rounded-3xl border border-line-strong bg-surface overflow-hidden hover:border-accent/50 transition-colors"
            >
              <div className={`relative aspect-[16/10] overflow-hidden bg-linear-to-br ${w.accent}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/80 px-3 py-1.5 rounded-full bg-background/40 backdrop-blur-md border border-line-strong">
                    {w.tag}
                  </span>
                  <span className="font-mono text-xs text-foreground/60">{w.year}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-foreground group-hover:translate-x-1 transition-transform">
                    {String(i + 1).padStart(2, "0")}.
                  </div>
                </div>
              </div>

              <div className="p-8 lg:p-10">
                <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {w.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8 text-sm">{w.desc}</p>
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-line">
                  {w.metrics.map((m) => (
                    <div key={m.l}>
                      <div className="font-heading text-xl md:text-2xl font-bold text-gradient-accent tabular-nums">{m.v}</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{m.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-heading font-bold tracking-tighter text-xl">
          WEB<span className="text-accent">ZEE</span>
        </div>
        <div className="text-xs text-muted-foreground">© {new Date().getFullYear()} WebZee Solutions. All rights reserved.</div>
        <div className="flex gap-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-accent transition-colors">Instagram</a>
          <a href="#" className="hover:text-accent transition-colors">Twitter / X</a>
        </div>
      </div>
    </footer>
  );
}
