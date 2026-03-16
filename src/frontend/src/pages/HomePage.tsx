import { Button } from "@/components/ui/button";
import { Award, BookOpen, Music, Star, Users } from "lucide-react";
import { motion } from "motion/react";

type Page = "home" | "schedule" | "dashboard" | "profile" | "admin";

interface HomePageProps {
  onNavigate: (page: Page) => void;
  isAuthenticated: boolean;
}

const FEATURES = [
  {
    icon: Music,
    title: "Expert Instructors",
    desc: "Learn from conservatory-trained professionals with years of performance experience.",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    desc: "Intimate groups of 4–10 students ensure personalized attention and faster progress.",
  },
  {
    icon: BookOpen,
    title: "All Skill Levels",
    desc: "From your very first note to concert-level mastery — we have a class for every stage.",
  },
  {
    icon: Award,
    title: "Structured Curriculum",
    desc: "Carefully designed programs that take you from fundamentals to full musical fluency.",
  },
];

const TESTIMONIALS = [
  {
    name: "Aria Thompson",
    instrument: "Piano",
    quote:
      "Within three months I was playing Chopin. The instructors here are simply extraordinary.",
    stars: 5,
  },
  {
    name: "Carlos Mendez",
    instrument: "Guitar",
    quote:
      "The songwriting workshop completely changed how I approach music. Highly recommend.",
    stars: 5,
  },
  {
    name: "Yuki Tanaka",
    instrument: "Violin",
    quote:
      "Shri Music Classes' advanced masterclasses prepared me for my first solo recital. Life-changing.",
    stars: 5,
  },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

export function HomePage({ onNavigate, isAuthenticated }: HomePageProps) {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-music-academy.dim_1400x700.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 staff-lines opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-primary font-semibold text-sm uppercase tracking-widest mb-4"
            >
              Online Music Academy
            </motion.p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
              Find Your
              <span className="text-primary italic"> Musical</span>
              <br />
              Voice
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              World-class music instruction from acclaimed professionals. Piano,
              guitar, violin, voice, drums, and more — available wherever you
              are.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                onClick={() => onNavigate("schedule")}
                data-ocid="home.browse.primary_button"
              >
                Browse Classes
              </Button>
              {!isAuthenticated && (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-muted/50"
                  onClick={() => onNavigate("profile")}
                  data-ocid="home.register.secondary_button"
                >
                  Register Free
                </Button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Floating note decorations */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute right-1/4 top-1/4 text-5xl opacity-20 hidden lg:block"
        >
          🎵
        </motion.div>
        <motion.div
          animate={{ y: [8, -8, 8] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute right-1/3 bottom-1/3 text-4xl opacity-15 hidden lg:block"
        >
          🎶
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "6+", label: "Instruments" },
              { value: "3", label: "Skill Levels" },
              { value: "200+", label: "Students" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="font-display text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Why Choose Shri Music Classes?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We believe great music education changes lives. Our platform brings
            world-class instruction to every student.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card border border-border rounded-xl p-6 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-base mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-bold text-center mb-14"
          >
            Student Stories
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className="flex gap-0.5 mb-3">
                  {STAR_KEYS.slice(0, t.stars).map((k) => (
                    <Star
                      key={k}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic leading-relaxed mb-4">
                  "{t.quote}"
                </p>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.instrument} Student
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-card border border-primary/20 rounded-2xl p-12 gold-glow max-w-2xl mx-auto"
        >
          <h2 className="font-display text-4xl font-bold mb-4">
            Begin Your Musical Journey
          </h2>
          <p className="text-muted-foreground mb-8">
            Join hundreds of students discovering the joy of music. Your first
            class is just a click away.
          </p>
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-10"
            onClick={() => onNavigate("schedule")}
            data-ocid="home.cta.primary_button"
          >
            Explore the Schedule
          </Button>
        </motion.div>
      </section>
    </main>
  );
}
