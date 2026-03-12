import { Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-3">
                <span className="text-gradient-red">BOXED</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A modern, beginner-friendly guide to Formula 1 — built for the 2026 era. Designed to educate, inspire, and look stunning.
              </p>
            </div>

            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider mb-4">Sections</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#2026-rules" className="hover:text-primary transition-colors">2026 Rules</a></li>
                <li><a href="#how-cars-work" className="hover:text-primary transition-colors">How Cars Work</a></li>
                <li><a href="#strategy" className="hover:text-primary transition-colors">Race Strategy</a></li>
                <li><a href="#teams" className="hover:text-primary transition-colors">Teams & Drivers</a></li>
                <li><a href="#qualifying" className="hover:text-primary transition-colors">Qualifying</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider mb-4">Roadmap</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-primary rounded-full" /> Live telemetry API
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-primary rounded-full" /> Interactive track maps
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-primary rounded-full" /> Driver statistics
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-xs">
              © 2026 Boxed. Built with passion for motorsport.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
