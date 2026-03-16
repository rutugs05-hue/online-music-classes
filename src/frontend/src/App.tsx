import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ProfileSetupModal } from "./components/ProfileSetupModal";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile, useIsCallerAdmin } from "./hooks/useQueries";
import { AdminPage } from "./pages/AdminPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { SchedulePage } from "./pages/SchedulePage";

export type Page = "home" | "schedule" | "dashboard" | "profile" | "admin";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const {
    data: profile,
    isLoading: profileLoading,
    isFetched: profileFetched,
  } = useGetCallerUserProfile();
  const { data: isAdmin } = useIsCallerAdmin();

  // Redirect to profile if logged in but no profile
  const showProfileSetup =
    isAuthenticated && !profileLoading && profileFetched && profile === null;

  // When admin logs in, auto-navigate to admin page
  useEffect(() => {
    if (isAdmin && currentPage === "home") {
      // Don't auto-navigate, just ensure nav shows admin link
    }
  }, [isAdmin, currentPage]);

  const handleNavigate = (page: Page) => {
    if ((page === "dashboard" || page === "profile") && !isAuthenticated) {
      return; // redirect handled by page itself
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="flex-1">
        {currentPage === "home" && (
          <HomePage
            onNavigate={handleNavigate}
            isAuthenticated={isAuthenticated}
          />
        )}
        {currentPage === "schedule" && (
          <SchedulePage
            isAuthenticated={isAuthenticated}
            onLoginRequired={() => {}}
          />
        )}
        {currentPage === "profile" && (
          <ProfilePage onNavigate={handleNavigate} />
        )}
        {currentPage === "dashboard" && (
          <DashboardPage onNavigate={handleNavigate} />
        )}
        {currentPage === "admin" && isAdmin && <AdminPage />}
        {currentPage === "admin" && !isAdmin && (
          <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-4">🚫</div>
              <h2 className="font-display text-2xl font-bold mb-2">
                Access Denied
              </h2>
              <p className="text-muted-foreground">
                You don't have permission to view this page.
              </p>
            </div>
          </main>
        )}
      </div>

      <Footer />
      <Toaster />

      {showProfileSetup && <ProfileSetupModal open={showProfileSetup} />}
    </div>
  );
}
