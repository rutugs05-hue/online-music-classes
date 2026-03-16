import { Heart, Music } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-border bg-card/50 mt-auto">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Music className="w-5 h-5 text-primary" />
              <span className="font-display font-bold text-lg">
                Shri Music Classes
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transforming the way the world learns music — one note at a time.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Instruments
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Piano & Keyboard</li>
              <li>Guitar & Bass</li>
              <li>Strings & Orchestra</li>
              <li>Voice & Performance</li>
              <li>Percussion & Drums</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Skill Levels
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Beginner — Start from scratch</li>
              <li>Intermediate — Expand your skills</li>
              <li>Advanced — Master your craft</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
          © {year}. Built with{" "}
          <Heart className="inline w-3 h-3 text-accent mx-1" /> using{" "}
          <a
            href={utm}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
