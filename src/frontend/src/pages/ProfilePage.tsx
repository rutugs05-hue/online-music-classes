import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SkillLevel } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCallerUserProfile, useSaveProfile } from "../hooks/useQueries";

type Page = "home" | "schedule" | "dashboard" | "profile" | "admin";

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const { mutateAsync: saveProfile, isPending } = useSaveProfile();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [instrument, setInstrument] = useState("");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.beginner);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
      setInstrument(profile.instrumentInterest);
      setSkillLevel(profile.skillLevel);
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !instrument.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      await saveProfile({
        name: name.trim(),
        email: email.trim(),
        instrumentInterest: instrument.trim(),
        skillLevel,
      });
      toast.success("Profile saved successfully!");
      onNavigate("dashboard");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center" data-ocid="profile.login_required.card">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="font-display text-2xl font-bold mb-2">
            Login Required
          </h2>
          <p className="text-muted-foreground mb-6">
            Please log in to view and edit your profile.
          </p>
          <Button
            onClick={() => onNavigate("home")}
            variant="outline"
            data-ocid="profile.go.home.button"
          >
            Go to Home
          </Button>
        </div>
      </main>
    );
  }

  if (profileLoading) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div
          className="flex items-center gap-3"
          data-ocid="profile.loading_state"
        >
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          <span className="text-muted-foreground">Loading profile...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">
                {profile ? "Edit Profile" : "Create Your Profile"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {profile
                  ? "Update your student information"
                  : "Set up your student account"}
              </p>
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-xl">
                Student Information
              </CardTitle>
              <CardDescription>
                This information helps us match you with the right classes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="profile-name">Full Name *</Label>
                  <Input
                    id="profile-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    data-ocid="profile.name.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-email">Email Address *</Label>
                  <Input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    data-ocid="profile.email.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-instrument">
                    Instrument Interest *
                  </Label>
                  <Input
                    id="profile-instrument"
                    value={instrument}
                    onChange={(e) => setInstrument(e.target.value)}
                    placeholder="e.g. Piano, Guitar, Violin..."
                    data-ocid="profile.instrument.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Skill Level</Label>
                  <Select
                    value={skillLevel}
                    onValueChange={(v) => setSkillLevel(v as SkillLevel)}
                  >
                    <SelectTrigger data-ocid="profile.skill.select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={SkillLevel.beginner}>
                        Beginner — Just starting out
                      </SelectItem>
                      <SelectItem value={SkillLevel.intermediate}>
                        Intermediate — Some experience
                      </SelectItem>
                      <SelectItem value={SkillLevel.advanced}>
                        Advanced — Years of practice
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isPending}
                  data-ocid="profile.save.submit_button"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                      Saving...
                    </>
                  ) : profile ? (
                    "Update Profile"
                  ) : (
                    "Create Profile"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
