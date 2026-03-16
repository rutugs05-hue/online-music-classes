import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DayOfWeek, SkillLevel } from "../backend.d";
import { ClassCard } from "../components/ClassCard";
import { SAMPLE_CLASSES } from "../data/sampleClasses";
import {
  useEnrollInClass,
  useGetAllClasses,
  useGetStudentEnrollments,
  useUnenrollFromClass,
} from "../hooks/useQueries";

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];

interface SchedulePageProps {
  isAuthenticated: boolean;
  onLoginRequired: () => void;
}

export function SchedulePage({
  isAuthenticated,
  onLoginRequired,
}: SchedulePageProps) {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [dayFilter, setDayFilter] = useState<string>("all");
  const [instrumentFilter, setInstrumentFilter] = useState<string>("all");

  const { data: backendClasses, isLoading } = useGetAllClasses();
  const { data: enrollments = [] } = useGetStudentEnrollments();
  const { mutateAsync: enroll, isPending: isEnrolling } = useEnrollInClass();
  const { mutateAsync: unenroll, isPending: isUnenrolling } =
    useUnenrollFromClass();

  const classes =
    backendClasses && backendClasses.length > 0
      ? backendClasses
      : SAMPLE_CLASSES;
  const enrolledIds = new Set(enrollments.map((e) => e.id));

  const filtered = classes.filter((c) => {
    const matchSearch =
      !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructorName.toLowerCase().includes(search.toLowerCase()) ||
      c.instrumentType.toLowerCase().includes(search.toLowerCase());
    const matchLevel = levelFilter === "all" || c.skillLevel === levelFilter;
    const matchDay = dayFilter === "all" || c.dayOfWeek === dayFilter;
    const matchInstrument =
      instrumentFilter === "all" || c.instrumentType === instrumentFilter;
    return matchSearch && matchLevel && matchDay && matchInstrument;
  });

  const instruments = [...new Set(classes.map((c) => c.instrumentType))];

  const handleEnroll = async (classId: string) => {
    try {
      await enroll(classId);
      toast.success("Successfully enrolled!");
    } catch {
      toast.error("Failed to enroll. Please try again.");
    }
  };

  const handleUnenroll = async (classId: string) => {
    try {
      await unenroll(classId);
      toast.success("Unenrolled from class.");
    } catch {
      toast.error("Failed to unenroll. Please try again.");
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Class Schedule
          </h1>
          <p className="text-muted-foreground">
            Browse all available music classes and find the perfect fit for your
            skill level.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search classes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="schedule.search.input"
            />
          </div>
          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger data-ocid="schedule.level.select">
              <SelectValue placeholder="All Levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value={SkillLevel.beginner}>Beginner</SelectItem>
              <SelectItem value={SkillLevel.intermediate}>
                Intermediate
              </SelectItem>
              <SelectItem value={SkillLevel.advanced}>Advanced</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dayFilter} onValueChange={setDayFilter}>
            <SelectTrigger data-ocid="schedule.day.select">
              <SelectValue placeholder="Any Day" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Day</SelectItem>
              {Object.values(DayOfWeek).map((d) => (
                <SelectItem key={d} value={d}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={instrumentFilter} onValueChange={setInstrumentFilter}>
            <SelectTrigger data-ocid="schedule.instrument.select">
              <SelectValue placeholder="All Instruments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Instruments</SelectItem>
              {instruments.map((inst) => (
                <SelectItem key={inst} value={inst}>
                  {inst}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="schedule.loading_state"
          >
            {SKELETON_KEYS.map((k) => (
              <div
                key={k}
                className="bg-card border border-border rounded-xl p-5 h-64 animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20" data-ocid="schedule.empty_state">
            <div className="text-5xl mb-4">🎵</div>
            <h3 className="font-display text-xl font-semibold mb-2">
              No classes found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your filters to find available classes.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setLevelFilter("all");
                setDayFilter("all");
                setInstrumentFilter("all");
                setSearch("");
              }}
              data-ocid="schedule.reset.button"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((cls, i) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <ClassCard
                  cls={cls}
                  isEnrolled={enrolledIds.has(cls.id)}
                  onEnroll={() => handleEnroll(cls.id)}
                  onUnenroll={() => handleUnenroll(cls.id)}
                  isEnrolling={isEnrolling || isUnenrolling}
                  isAuthenticated={isAuthenticated}
                  onLoginRequired={onLoginRequired}
                  index={i + 1}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
