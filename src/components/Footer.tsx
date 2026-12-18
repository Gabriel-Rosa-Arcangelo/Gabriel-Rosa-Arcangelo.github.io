import { Link } from "react-router-dom";
import { ArrowUp, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resumes, socialLinks } from "@/data/projects";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-background/80">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-foreground">Gabriel Rosa Arcangelo</span>
                <span className="text-xs text-muted-foreground">Senior Python/Django &amp; AI Engineer</span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Python · Django · PostgreSQL · Celery · Redis · AWS · LLM integrations, AI agents &amp; MCP.
              Building the software layer between models and real users.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 p-2 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-8 w-8" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 p-2 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-8 w-8" />
              </a>
              <a
                href={`mailto:${socialLinks.email}`}
                className="rounded-full border border-white/10 p-2 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Email"
              >
                <Mail className="h-8 w-8" />
              </a>
            </div>
          </div>

          <div className="glass-card p-6">
            <h4 className="text-lg font-display font-semibold text-foreground">
              Hiring for your team?
            </h4>
            <p className="mt-2 text-sm text-muted-foreground">
              Grab my resume or send a message. I&apos;m open to remote backend and AI engineering roles.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={resumes[0].href} download>
                <Button size="sm" className="btn-glow">
                  <FileDown className="h-4 w-4" />
                  Download CV
                </Button>
              </a>
              <Link to="/projects">
                <Button size="sm" variant="outline">
                  View Work
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Remote",
                "UTC-3",
                "English · Portuguese · Italian",
              ].map((item) => (
                <span key={item} className="tech-badge">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Gabriel Rosa Arcangelo. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
