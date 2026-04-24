import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sparkles, Smile, Stethoscope, ShieldCheck, Star, Calendar, ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/hero-dental.jpg";
import AnimatedBackground from "@/components/AnimatedBackground";
import doc1 from "@/assets/doctor-1.jpg";
import doc2 from "@/assets/doctor-2.jpg";
import doc3 from "@/assets/doctor-3.jpg";
import { services } from "@/data/services";

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-background">
        <AnimatedBackground variant="hero" />
        <div className="container py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/70 backdrop-blur border border-primary/10 text-sm text-primary font-medium">
              <Sparkles className="size-3.5" /> Trusted by 10,000+ patients
            </span>
            <h1 className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl mt-5 leading-[1.05]">
              Your Smile,<br />
              <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Our Priority.
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Gentle, modern dental care from a team that listens. From routine cleanings to full smile makeovers — we've got you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg">
                <Link to="/book">
                  <Calendar className="size-4" /> Book Appointment
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">
                  Our Services <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[doc1, doc2, doc3].map((d, i) => (
                  <img key={i} src={d} alt="" className="size-10 rounded-full border-2 border-background object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
                </div>
                <p className="text-sm text-muted-foreground">4.9 from 1,200+ reviews</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <img
              src={heroImg}
              alt="Modern dental clinic interior"
              width={1536}
              height={1024}
              className="rounded-3xl shadow-card w-full h-auto object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -left-6 bg-background rounded-2xl shadow-card p-5 hidden md:block animate-float">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl gradient-primary flex items-center justify-center">
                  <ShieldCheck className="size-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-display font-bold text-lg">Safe & Sterile</div>
                  <div className="text-sm text-muted-foreground">Hospital-grade hygiene</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative overflow-hidden">
        <AnimatedBackground variant="grid" />
        <div className="container py-20 relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs">What we do</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-2">Comprehensive dental care</h2>
          <p className="text-muted-foreground mt-4">Every service designed around your comfort and long-term oral health.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card className="p-7 h-full border-border/60 hover:border-primary/30 hover:shadow-card transition-smooth group">
                <div className="size-12 rounded-xl bg-secondary text-primary flex items-center justify-center mb-5 group-hover:gradient-primary group-hover:text-primary-foreground transition-smooth">
                  <s.icon className="size-6" />
                </div>
                <h3 className="font-display font-bold text-xl">{s.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{s.short}</p>
              </Card>
            </motion.div>
          ))}
        </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="relative overflow-hidden bg-secondary/40">
        <AnimatedBackground variant="mesh" />
        <div className="container py-20 relative">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-primary font-semibold uppercase tracking-widest text-xs">Meet the team</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl mt-2">Doctors who care</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Dr. Amelia Carter", role: "Cosmetic Dentistry", img: doc1 },
              { name: "Dr. James Bennett", role: "Endodontics", img: doc2 },
              { name: "Dr. Sofia Rivera", role: "Orthodontics", img: doc3 },
            ].map((d) => (
              <Card key={d.name} className="overflow-hidden border-border/60 hover:shadow-card transition-smooth hover:-translate-y-1 duration-300">
                <img src={d.img} alt={d.name} loading="lazy" width={768} height={896} className="w-full aspect-[4/5] object-cover" />
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg">{d.name}</h3>
                  <p className="text-primary text-sm">{d.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden">
        <AnimatedBackground variant="soft" />
        <div className="container py-20 relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs">Patients say</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-2">Smiles we've made</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Priya M.", text: "Best dental experience I've ever had. Painless, fast, and the staff is so kind." },
            { name: "Marcus L.", text: "My whitening results are unreal. I keep catching myself smiling more." },
            { name: "Elena S.", text: "They explain every step. I finally don't dread the dentist." },
          ].map((t) => (
            <Card key={t.name} className="p-7 bg-gradient-soft border-0">
              <div className="flex gap-0.5 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="text-foreground/90 leading-relaxed">"{t.text}"</p>
              <p className="mt-4 font-semibold text-sm">— {t.name}</p>
            </Card>
          ))}
        </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-10 md:p-16 text-center text-primary-foreground shadow-glow">
          {/* CTA decorative animations */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-20 -left-20 size-72 rounded-full bg-primary-foreground/10 blur-3xl animate-blob" />
            <div className="absolute -bottom-24 -right-16 size-80 rounded-full bg-primary-foreground/10 blur-3xl animate-blob-slow" />
            <div className="absolute top-10 right-10 size-24 rounded-full border-2 border-primary-foreground/20 animate-pulse-ring" />
            <div className="absolute bottom-10 left-10 size-16 rounded-full border-2 border-primary-foreground/20 animate-pulse-ring" style={{ animationDelay: "-2s" }} />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(var(--primary-foreground) / 0.15), transparent)",
                backgroundSize: "200% 100%",
                animation: "shimmer 6s linear infinite",
              }}
            />
          </div>
          <div className="relative">
            <Smile className="size-12 mx-auto mb-4 opacity-90 animate-float" />
            <h2 className="font-display font-bold text-3xl md:text-5xl">Ready for a brighter smile?</h2>
            <p className="mt-4 opacity-90 max-w-xl mx-auto">Book your appointment in under a minute. We'll confirm by phone or email.</p>
            <Button asChild size="lg" className="mt-7 bg-background text-primary hover:bg-background/90 shadow-card hover:scale-105 transition-transform">
              <Link to="/book">
                <Calendar className="size-4" /> Book Appointment
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
