import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Loader2, Music, User } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { ClassCard } from "../components/ClassCard";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useGetStudentEnrollments,
  useUnenrollFromClass,
} from "../hooks/useQueries";

type Page = "home" | "schedule" | "dashboard" | "profile" | "admin";

interface DashboardPageProps {
  onNavigate: (page: Page) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const { data: enrollments = [], isLoading: enrollmentsLoading } =
    useGetStudentEnrollments();
  const { mutateAsync: unenroll, isPending: isUnenrolling } =
    useUnenrollFromClass();

  const handleUnenroll = async (classId: string) => {
    try {
      await unenroll(classId);
      toast.success("Successfully unenrolled from class.");
    } catch {
      toast.error("Failed to unenroll. Please try again.");
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="font-display text-2xl font-bold mb-2">
            Login Required
          </h2>
          <p className="text-muted-foreground mb-6">
            Please log in to view your dashboard.
          </p>
          <Button
            variant="outline"
            onClick={() => onNavigate("home")}
            data-ocid="dashboard.go.home.button"
          >
            Go to Home
          </Button>
        </div>
      </main>
    );
  }

  const isLoading = profileLoading || enrollmentsLoading;

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="font-display text-4xl font-bold text-foreground mb-1">
                {isLoading
                  ? "Dashboard"
                  : `Welcome back${profile ? `, ${profile.name.split(" ")[0]}` : ""}!`}
              </h1>
              <p className="text-muted-foreground">
                Track your enrolled classes and manage your learning journey.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("profile")}
              data-ocid="dashboard.edit.profile.button"
            >
              <User className="w-4 h-4 mr-1" /> Edit Profile
            </Button>
          </div>

          {isLoading ? (
            <div
              className="flex items-center gap-3 py-20 justify-center"
              data-ocid="dashboard.loading_state"
            >
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
              <span className="text-muted-foreground">
                Loading your dashboard...
              </span>
            </div>
          ) : (
            <>
              {/* Profile Summary */}
              {profile && (
                <Card className="bg-card border-border mb-8">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <Music className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground">
                          {profile.name}
                        </p>
                        <p className="text-sm text-muted-foreground truncate">
                          {profile.email}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          {profile.instrumentInterest}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="text-xs capitalize"
                        >
                          {profile.skillLevel}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Enrolled Classes */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-xl flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    My Classes
                    <Badge variant="secondary" className="ml-1">
                      {enrollments.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {enrollments.length === 0 ? (
                    <div
                      className="text-center py-12"
                      data-ocid="dashboard.enrollments.empty_state"
                    >
                      <div className="text-4xl mb-3">🎵</div>
                      <p className="font-display text-lg font-semibold mb-1">
                        No classes yet
                      </p>
                      <p className="text-sm text-muted-foreground mb-5">
                        Explore the schedule and enroll in your first class.
                      </p>
                      <Button
                        onClick={() => onNavigate("schedule")}
                        className="bg-primary text-primary-foreground"
                        data-ocid="dashboard.browse.schedule.button"
                      >
                        Browse Classes
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {enrollments.map((cls, i) => (
                        <ClassCard
                          key={cls.id}
                          cls={cls}
                          isEnrolled
                          onUnenroll={() => handleUnenroll(cls.id)}
                          isEnrolling={isUnenrolling}
                          isAuthenticated
                          index={i + 1}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </motion.div>
      </div>
    </main>
  );
}
