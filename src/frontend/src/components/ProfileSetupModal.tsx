import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Music } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SkillLevel } from "../backend.d";
import { useSaveProfile } from "../hooks/useQueries";

interface ProfileSetupModalProps {
  open: boolean;
}

export function ProfileSetupModal({ open }: ProfileSetupModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [instrument, setInstrument] = useState("");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.beginner);
  const { mutateAsync, isPending } = useSaveProfile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !instrument.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await mutateAsync({
        name: name.trim(),
        email: email.trim(),
        instrumentInterest: instrument.trim(),
        skillLevel,
      });
      toast.success("Welcome to Shri Music Classes!");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent
        className="sm:max-w-md"
        data-ocid="profile.setup.dialog"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <Music className="w-5 h-5 text-primary" />
            <DialogTitle className="font-display text-xl">
              Complete Your Profile
            </DialogTitle>
          </div>
          <DialogDescription>
            Tell us about yourself to get personalized class recommendations.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="setup-name">Full Name</Label>
            <Input
              id="setup-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              data-ocid="profile.setup.name.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="setup-email">Email Address</Label>
            <Input
              id="setup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              data-ocid="profile.setup.email.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="setup-instrument">Instrument Interest</Label>
            <Input
              id="setup-instrument"
              value={instrument}
              onChange={(e) => setInstrument(e.target.value)}
              placeholder="e.g. Piano, Guitar, Violin..."
              data-ocid="profile.setup.instrument.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Skill Level</Label>
            <Select
              value={skillLevel}
              onValueChange={(v) => setSkillLevel(v as SkillLevel)}
            >
              <SelectTrigger data-ocid="profile.setup.skill.select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SkillLevel.beginner}>Beginner</SelectItem>
                <SelectItem value={SkillLevel.intermediate}>
                  Intermediate
                </SelectItem>
                <SelectItem value={SkillLevel.advanced}>Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground"
            disabled={isPending}
            data-ocid="profile.setup.submit.button"
          >
            {isPending ? "Saving..." : "Complete Registration"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
