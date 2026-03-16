import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Music2, Users } from "lucide-react";
import type { MusicClass } from "../backend.d";
import { SkillLevel } from "../backend.d";

const INSTRUMENT_ICONS: Record<string, string> = {
  Piano: "🎹",
  Guitar: "🎸",
  Violin: "🎻",
  Drums: "🥁",
  Voice: "🎤",
  Flute: "🎶",
};

const LEVEL_COLORS: Record<SkillLevel, string> = {
  [SkillLevel.beginner]:
    "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  [SkillLevel.intermediate]:
    "bg-amber-500/20 text-amber-300 border-amber-500/30",
  [SkillLevel.advanced]: "bg-rose-500/20 text-rose-300 border-rose-500/30",
};

const DAY_LABELS: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

interface ClassCardProps {
  cls: MusicClass;
  isEnrolled?: boolean;
  onEnroll?: () => void;
  onUnenroll?: () => void;
  isEnrolling?: boolean;
  isAuthenticated?: boolean;
  onLoginRequired?: () => void;
  index?: number;
}

export function ClassCard({
  cls,
  isEnrolled,
  onEnroll,
  onUnenroll,
  isEnrolling,
  isAuthenticated,
  onLoginRequired,
  index = 1,
}: ClassCardProps) {
  const icon = INSTRUMENT_ICONS[cls.instrumentType] ?? "🎵";

  return (
    <div
      className="bg-card border border-border rounded-xl p-5 card-hover flex flex-col gap-4"
      data-ocid={`schedule.class.item.${index}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="font-display font-semibold text-base text-foreground leading-tight">
              {cls.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {cls.instructorName}
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className={`text-xs shrink-0 ${LEVEL_COLORS[cls.skillLevel]}`}
        >
          {cls.skillLevel.charAt(0).toUpperCase() + cls.skillLevel.slice(1)}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
        {cls.description}
      </p>

      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-primary/70" />
          <span>
            {DAY_LABELS[cls.dayOfWeek] ?? cls.dayOfWeek} · {cls.time}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-primary/70" />
          <span>{cls.duration.toString()} min</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Music2 className="w-3.5 h-3.5 text-primary/70" />
          <span>{cls.instrumentType}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-primary/70" />
          <span>Max {cls.maxCapacity.toString()} students</span>
        </div>
      </div>

      {(onEnroll || onUnenroll) && (
        <div className="pt-1">
          {isEnrolled ? (
            <Button
              variant="outline"
              size="sm"
              className="w-full border-destructive/40 text-destructive hover:bg-destructive/10"
              onClick={onUnenroll}
              disabled={isEnrolling}
              data-ocid={`schedule.unenroll.button.${index}`}
            >
              {isEnrolling ? "Processing..." : "Unenroll"}
            </Button>
          ) : (
            <Button
              size="sm"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={isAuthenticated ? onEnroll : onLoginRequired}
              disabled={isEnrolling}
              data-ocid={`schedule.enroll.button.${index}`}
            >
              {isEnrolling
                ? "Enrolling..."
                : isAuthenticated
                  ? "Enroll"
                  : "Login to Enroll"}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
