import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  FileDown,
  Gauge,
  Github,
  Linkedin,
  LockKeyhole,
  ServerCog,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsSection from "@/components/SkillsSection";
import ContactForm from "@/components/ContactForm";
import ArchitecturePanel from "@/components/ArchitecturePanel";
import ProjectDirectory from "@/components/ProjectDirectory";
import TechIcon from "@/components/TechIcon";
import { projects, ndaProjects, principles, experience, skills, socialLinks, resumes } from "@/data/projects";

const sectionByPath: Record<string, string> = {
  "/projects": "projects",
  "/services": "services",
  "/experience": "experience",
  "/stack": "stack",
  "/about": "about",
  "/contact": "contact",
};

const impactMetrics = [
  {
    value: "5+",
    label: "years shipping production software",
    icon: CalendarCheck,
  },
  {
    value: "200+",
    label: "client sites served by my dashboards",
    icon: Building2,
  },
  {
    value: "~70%",
    label: "faster critical endpoints via async queues",
    icon: Gauge,
  },
  {
    value: "6",
    label: "public projects with tests and CI",
    icon: ServerCog,
  },
];

const Index = () => {
  const location = useLocation();
  const featuredProjects = projects.filter((p) => p.featured);
  const [showWhoAmI, setShowWhoAmI] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);

  const handleCompile = () => {
    if (isCompiling) return;
    setIsCompiling(true);
    setShowWhoAmI(false);
    window.setTimeout(() => {
      setShowWhoAmI(true);
      setIsCompiling(false);
    }, 700);
  };

  useEffect(() => {
    const target = sectionByPath[location.pathname];
    if (!target) return;

    const handle = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);

    return () => window.clearTimeout(handle);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 -z-10 mesh-bg" />
      <div className="fixed inset-0 -z-10 grid-overlay opacity-50" />
      <div className="noise-overlay" />

      <Navbar />

      <main className="relative">
        <section
          id="home"
          className="relative pt-28 pb-20 md:pt-36 overflow-hidden"
          style={{ paddingTop: "calc(7rem + 0px)" }}
        >
          <div className="absolute inset-0 z-0 hero-grid" />
          <div className="container relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-full text-[10px] font-mono uppercase leading-relaxed tracking-[0.22em] text-accent sm:text-xs sm:tracking-[0.35em]"
              >
                <span className="hero-tag max-w-full text-left">
                  Senior Python/Django &amp; AI Engineer
                </span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-display font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl"
              >
                Complex data.
                <span className="gradient-text block">Dependable systems.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg text-muted-foreground"
              >
                I build the software layer between models and real users: APIs, multi-tenant SaaS
                backends, async workflows, and LLM-powered features. Python, Django, Celery, and
                PostgreSQL, shipped to production and kept running.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link to="/projects" className="w-full sm:w-auto">
                  <Button size="lg" className="btn-glow w-full sm:w-auto">
                    Explore selected work
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href={resumes[0].href} download className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-primary/50 bg-primary/15 text-primary shadow-[0_16px_36px_-24px_hsl(var(--primary)/0.7)] hover:bg-primary/25 sm:w-auto"
                  >
                    <FileDown className="h-4 w-4" />
                    Download CV
                  </Button>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                {[
                  "Git",
                  "Python",
                  "Django",
                  "Celery",
                  "Redis",
                  "PostgreSQL",
                  "Docker",
                  "React",
                  "TypeScript",
                ].map((tech) =>
                  <span
                    key={tech}
                    aria-label={tech}
                    title={tech}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/25 bg-primary/10 shadow-[0_10px_24px_-18px_hsl(var(--primary)/0.6)] transition-transform duration-200 hover:scale-150"
                  >
                    <TechIcon name={tech} size={28} className="opacity-95" />
                  </span>,
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-10 flex items-center gap-4"
              >
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/70 px-4 py-2 text-sm font-medium text-foreground shadow-[0_12px_28px_-22px_hsl(var(--primary)/0.6)] transition-colors hover:border-primary/50 hover:bg-primary/10"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/70 px-4 py-2 text-sm font-medium text-foreground shadow-[0_12px_28px_-22px_hsl(var(--primary)/0.6)] transition-colors hover:border-primary/50 hover:bg-primary/10"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ArchitecturePanel />
            </motion.div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {impactMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="metric-card"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-3xl font-display font-semibold text-foreground md:text-4xl">
                        {metric.value}
                      </p>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10">
                        <Icon className="h-4 w-4 text-primary" />
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-mono uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
                      {metric.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="container">
          <div className="section-divider" />
        </div>

        <section id="projects" className="py-20 md:py-28">
          <div className="container">
            <SectionHeader
              subtitle="Featured Work"
              title="Selected systems, built in public"
              description="Synthetic and sanitized case studies that demonstrate the same engineering patterns I use professionally, without exposing client data or proprietary rules."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>

            <div className="mt-12">
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Public repository directory
                  </p>
                  <h3 className="mt-2 text-2xl font-display font-semibold text-foreground">
                    All public engineering projects
                  </h3>
                </div>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-accent"
                >
                  View GitHub profile
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <ProjectDirectory projects={projects} />
            </div>

            <div className="confidential-section mt-16 p-6 md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-amber-200">
                    <LockKeyhole className="h-3.5 w-3.5" />
                    Professional work
                  </p>
                  <h3 className="mt-2 text-xl font-display font-semibold text-foreground">
                    Production impact, described at a safe level
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
                    These summaries cover outcomes and engineering capabilities only. They exclude
                    client code, datasets, endpoints, infrastructure details, and business rules.
                  </p>
                </div>
                <Link to="/contact">
                  <Button size="sm" variant="outline">
                    Request details
                  </Button>
                </Link>
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                {ndaProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="section-divider" />
        </div>

        <section id="experience" className="py-20 md:py-28">
          <div className="container">
            <SectionHeader
              subtitle="Experience"
              title="From research to production SaaS"
              description="Backend work for a US enterprise SaaS platform and data-intensive products, followed by the foundation that shaped it."
            />
            <ExperienceTimeline experience={experience} />
          </div>
        </section>

        <div className="container">
          <div className="section-divider" />
        </div>

        <section id="services" className="py-20 md:py-28">
          <div className="container">
            <SectionHeader
              subtitle="How I work"
              title="Engineering principles I bring to a team"
              description="The habits behind the projects: predictable APIs, async by default, security designed in, and AI used where it helps."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {principles.map((principle, index) => (
                <ServiceCard key={principle.id} service={principle} index={index} />
              ))}
            </div>
          </div>
        </section>

        <div className="container">
          <div className="section-divider" />
        </div>

        <section id="stack" className="py-20 md:py-28">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.45fr_0.55fr] lg:items-start">
              <div className="min-w-0">
                <SectionHeader
                  subtitle="Tech Stack"
                  title="Tools I rely on to ship safely"
                  description="Modern backend tooling that keeps systems observable, maintainable, and secure."
                  align="left"
                />
                <div className="glass-card p-6">
                  <h3 className="text-lg font-display font-semibold text-foreground">
                    Backend-first, product-focused
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    I prioritize API design, data integrity, and automation. The result is software that
                    scales gracefully and lets your team move faster with confidence.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "API Design",
                      "Async Jobs",
                      "Observability",
                      "Security",
                      "Data Pipelines",
                      "LLM Integration",
                    ].map((item) => (
                      <span key={item} className="tech-badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <SkillsSection skills={skills} />
            </div>
          </div>
        </section>

        <div className="container">
          <div className="section-divider" />
        </div>

        <section id="about" className="py-20 md:py-28">
          <div className="container">
            <div className="grid gap-12 lg:gap-10 lg:grid-cols-[600px_minmax(0,1fr)] lg:items-start">
              <div className="space-y-6">
                <div className="flex w-full max-w-none flex-col items-start gap-4 text-left lg:max-w-sm lg:items-center lg:text-center">
                  <div className="h-44 w-44 overflow-hidden rounded-full border-4 border-primary/40 bg-card shadow-[0_0_40px_-24px_hsl(var(--primary)/0.6)] sm:h-52 sm:w-52">
                    <img
                      src="/profile.jpg"
                      alt="Gabriel Rosa Arcangelo"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-mono uppercase tracking-[0.2em] text-muted-foreground">
                      Profile
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Backend and AI engineering for SaaS and data-intensive products.
                    </p>
                  </div>
                </div>

                <div className="glass-card p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                      whoAmI()
                    </p>
                    <button
                      type="button"
                      onClick={handleCompile}
                      disabled={isCompiling}
                      className="inline-flex items-center gap-2 rounded-full border border-[#44475a] bg-[#1f212a] px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#f8f8f2] transition-colors hover:border-[#6272a4] disabled:opacity-60"
                    >
                      {isCompiling ? (
                        <>
                          Compiling
                          <span className="inline-flex h-2 w-2 rounded-full bg-[#50fa7b] animate-pulse" />
                        </>
                      ) : (
                        "Compile"
                      )}
                    </button>
                  </div>
                  <pre className="mt-3 min-h-[220px] overflow-x-hidden rounded-xl p-4 text-[11px] leading-snug code-dracula whitespace-pre-wrap break-words sm:min-h-[240px] sm:overflow-x-auto sm:text-xs sm:whitespace-pre">
<code>
  <span className="code-keyword">function</span>{" "}
  <span className="code-fn">whoAmI</span>
  <span className="code-punct">()</span>{" "}
  <span className="code-punct">{"{"}</span>
  {"\n"}  <span className="code-keyword">return</span>{" "}
  <span className="code-punct">{"{"}</span>
  {"\n"}    <span className="code-prop">role</span>
  <span className="code-punct">: </span>
  <span className="code-string">&quot;Senior Python/Django &amp; AI Engineer&quot;</span>
  <span className="code-punct">,</span>
  {"\n"}    <span className="code-prop">focus</span>
  <span className="code-punct">: [</span>
  <span className="code-string">&quot;REST APIs&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Async Workflows&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;LLM Integrations&quot;</span>
  <span className="code-punct">],</span>
  {"\n"}    <span className="code-prop">stack</span>
  <span className="code-punct">: [</span>
  <span className="code-string">&quot;Python&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Django&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;PostgreSQL&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Celery&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Redis&quot;</span>
  <span className="code-punct">],</span>
  {"\n"}    <span className="code-prop">domain</span>
  <span className="code-punct">: [</span>
  <span className="code-string">&quot;Enterprise SaaS&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Data Platforms&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;AI Tooling&quot;</span>
  <span className="code-punct">],</span>
  {"\n"}    <span className="code-prop">strengths</span>
  <span className="code-punct">: [</span>
  <span className="code-string">&quot;Performance&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Data Integrity&quot;</span>
  <span className="code-punct">, </span>
  <span className="code-string">&quot;Clean Architecture&quot;</span>
  <span className="code-punct">],</span>
  {"\n"}  <span className="code-punct">{"};"}</span>
  {"\n"}<span className="code-punct">{"}"}</span>
  {"\n\n"}<span className="code-keyword">const</span>{" "}
  <span className="code-prop">profile</span>
  <span className="code-punct"> = </span>
  <span className="code-fn">whoAmI</span>
  <span className="code-punct">();</span>
  {"\n"}<span className="code-prop">console</span>
  <span className="code-punct">.</span>
  <span className="code-fn">log</span>
  <span className="code-punct">(</span>
  <span className="code-prop">profile</span>
  <span className="code-punct">);</span>
</code>
                  </pre>
                  {showWhoAmI && (
                    <div className="mt-3 rounded-xl border border-[#44475a] bg-[#1f212a] p-3 text-xs text-[#f8f8f2]">
                      <span className="code-keyword">Output:</span>{" "}
                      Senior Python/Django &amp; AI Engineer · APIs &amp; async workflows · Multi-tenant SaaS
                      · LLM integrations · Remote
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full">
                <SectionHeader
                  subtitle="About"
                  title="Senior Python/Django & AI Engineer"
                  description="Production backends for SaaS and data-intensive products, with a growing focus on LLM-powered features."
                  align="left"
                />
                <div className="space-y-4 text-muted-foreground max-w-none text-left md:text-justify">
                  <p>
                    I&apos;m a backend engineer with 5+ years shipping production software in Python and
                    Django. Today I work on a US enterprise SaaS platform with a distributed team:
                    multi-tenant APIs, enterprise SSO, async workflows, and security hardening.
                  </p>
                  <p>
                    Before that I built data platforms, real-time dashboards, and reporting pipelines for
                    data-heavy products, including moving heavy exports to Celery and S3 for ~70% faster
                    critical endpoints. I&apos;m increasingly working with LLM integrations, AI agents, and
                    MCP tooling.
                  </p>
                  <p>
                    I studied Biomedical Informatics at the University of São Paulo (USP), which taught me
                    to care about data integrity, performance, and clean architecture.
                  </p>
                </div>
                <div className="mt-6 glass-card p-6">
                  <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                    Availability
                  </h4>
                  <p className="mt-2 text-sm text-foreground">
                    Open to remote full-time or long-term contract roles with international teams.
                    Async-friendly, with overlap for US and EU business hours.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        <div className="container">
          <div className="section-divider" />
        </div>

        <section id="contact" className="py-20 md:py-28">
          <div className="container">
            <SectionHeader
              subtitle="Contact"
              title="Let&apos;s talk"
              description="Hiring for a backend or AI engineering role? Send a note or grab my CV."
            />
            <div className="mx-auto max-w-5xl">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
