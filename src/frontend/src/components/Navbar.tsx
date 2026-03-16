import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, Music, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../hooks/useQueries";

type Page = "home" | "schedule" | "dashboard" | "profile" | "admin";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const qc = useQueryClient();
  const isAuthenticated = !!identity;
  const { data: isAdmin } = useIsCallerAdmin();

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      qc.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        if (error.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const navLinks: {
    label: string;
    page: Page;
    auth?: boolean;
    admin?: boolean;
  }[] = [
    { label: "Home", page: "home" },
    { label: "Schedule", page: "schedule" },
    { label: "Dashboard", page: "dashboard", auth: true },
    { label: "Admin", page: "admin", admin: true },
  ];

  const visibleLinks = navLinks.filter(
    (l) =>
      (!l.auth && !l.admin) ||
      (l.auth && isAuthenticated) ||
      (l.admin && isAdmin),
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Music className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-lg text-foreground">
            Shri Music Classes
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {visibleLinks.map((link) => (
            <button
              type="button"
              key={link.page}
              onClick={() => onNavigate(link.page)}
              data-ocid={`nav.${link.page}.link`}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === link.page
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && (
            <button
              type="button"
              onClick={() => onNavigate("profile")}
              data-ocid="nav.profile.link"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              My Profile
            </button>
          )}
          <Button
            onClick={handleAuth}
            disabled={loginStatus === "logging-in"}
            variant={isAuthenticated ? "outline" : "default"}
            size="sm"
            data-ocid="nav.login.button"
            className={
              isAuthenticated
                ? ""
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }
          >
            {loginStatus === "logging-in"
              ? "Logging in..."
              : isAuthenticated
                ? "Log Out"
                : "Log In"}
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.mobile.toggle"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 px-4 py-3 space-y-1">
          {visibleLinks.map((link) => (
            <button
              type="button"
              key={link.page}
              onClick={() => {
                onNavigate(link.page);
                setMobileOpen(false);
              }}
              data-ocid={`nav.mobile.${link.page}.link`}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === link.page
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-border mt-2">
            <Button
              onClick={() => {
                handleAuth();
                setMobileOpen(false);
              }}
              disabled={loginStatus === "logging-in"}
              variant={isAuthenticated ? "outline" : "default"}
              size="sm"
              className="w-full"
              data-ocid="nav.mobile.login.button"
            >
              {loginStatus === "logging-in"
                ? "Logging in..."
                : isAuthenticated
                  ? "Log Out"
                  : "Log In"}
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
