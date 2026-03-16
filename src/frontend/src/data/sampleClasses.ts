import { DayOfWeek, SkillLevel } from "../backend.d";
import type { MusicClass } from "../backend.d";

export const SAMPLE_CLASSES: MusicClass[] = [
  {
    id: "sample-1",
    title: "Classical Piano Foundations",
    instrumentType: "Piano",
    instructorName: "Dr. Elena Marchetti",
    skillLevel: SkillLevel.beginner,
    dayOfWeek: DayOfWeek.monday,
    time: "10:00 AM",
    duration: BigInt(60),
    maxCapacity: BigInt(8),
    description:
      "Learn proper technique, posture, and the fundamentals of classical piano repertoire. Perfect for absolute beginners ready to embark on their musical journey.",
  },
  {
    id: "sample-2",
    title: "Acoustic Guitar & Songwriting",
    instrumentType: "Guitar",
    instructorName: "Marco Rivera",
    skillLevel: SkillLevel.intermediate,
    dayOfWeek: DayOfWeek.tuesday,
    time: "2:00 PM",
    duration: BigInt(75),
    maxCapacity: BigInt(6),
    description:
      "Explore fingerpicking patterns, chord progressions, and the art of songwriting. Bring your own acoustic guitar and creative ideas.",
  },
  {
    id: "sample-3",
    title: "Violin Masterclass",
    instrumentType: "Violin",
    instructorName: "Dr. Sarah Kim",
    skillLevel: SkillLevel.advanced,
    dayOfWeek: DayOfWeek.wednesday,
    time: "11:00 AM",
    duration: BigInt(90),
    maxCapacity: BigInt(4),
    description:
      "Intensive sessions focusing on advanced bowing techniques, vibrato refinement, and preparation for competitive performance. Students should have 3+ years experience.",
  },
  {
    id: "sample-4",
    title: "Jazz Drum Workshop",
    instrumentType: "Drums",
    instructorName: "Leo Davis",
    skillLevel: SkillLevel.intermediate,
    dayOfWeek: DayOfWeek.thursday,
    time: "4:00 PM",
    duration: BigInt(60),
    maxCapacity: BigInt(5),
    description:
      "Dive into jazz rhythms, brush technique, and improvisation. Learn to groove with a band and develop your own unique rhythmic voice.",
  },
  {
    id: "sample-5",
    title: "Voice & Performance Training",
    instrumentType: "Voice",
    instructorName: "Isabella Santos",
    skillLevel: SkillLevel.beginner,
    dayOfWeek: DayOfWeek.saturday,
    time: "9:00 AM",
    duration: BigInt(60),
    maxCapacity: BigInt(10),
    description:
      "Develop breath control, vocal range, and stage confidence. Covers pop, musical theatre, and classical styles in an encouraging group environment.",
  },
  {
    id: "sample-6",
    title: "Concert Flute Ensemble",
    instrumentType: "Flute",
    instructorName: "Prof. James Chen",
    skillLevel: SkillLevel.advanced,
    dayOfWeek: DayOfWeek.friday,
    time: "3:00 PM",
    duration: BigInt(90),
    maxCapacity: BigInt(6),
    description:
      "Collaborative ensemble work performing orchestral and chamber repertoire. Focus on blend, intonation, and artistic interpretation at the professional level.",
  },
];
