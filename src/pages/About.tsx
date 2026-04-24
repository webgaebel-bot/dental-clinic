import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Heart, Target, Sparkles } from "lucide-react";
import doc1 from "@/assets/doctor-1.jpg";
import doc2 from "@/assets/doctor-2.jpg";
import doc3 from "@/assets/doctor-3.jpg";

const About = () => {
  return (
    <>
      <section className="gradient-hero">
        <div className="container py-20 text-center max-w-3xl">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs">About us</p>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl mt-3">
            Compassionate care, <span className="text-primary">modern dentistry</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            For over 15 years, Brightsmile Dental has been the trusted dental home for thousands of families. We blend cutting-edge technology with a warm, personal touch.
          </p>
        </div>
      </section>

      <section className="container py-20 grid md:grid-cols-2 gap-10">
        {[
          { icon: Target, title: "Our Mission", text: "To make exceptional dental care accessible, comfortable, and stress-free for every patient who walks through our doors." },
          { icon: Heart, title: "Our Vision", text: "A world where everyone smiles with confidence — supported by honest, gentle, and modern dental care." },
        ].map((b, i) => (
          <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Card className="p-8 h-full border-border/60">
              <div className="size-12 rounded-xl gradient-primary flex items-center justify-center mb-5">
                <b.icon className="size-6 text-primary-foreground" />
              </div>
              <h2 className="font-display font-bold text-2xl">{b.title}</h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">{b.text}</p>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Sparkles className="size-8 text-primary mx-auto" />
            <h2 className="font-display font-bold text-4xl md:text-5xl mt-3">Meet our doctors</h2>
            <p className="text-muted-foreground mt-3">Specialists committed to your comfort and care.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Dr. Amelia Carter", role: "Cosmetic Dentistry", bio: "15+ years specializing in smile design and porcelain veneers.", img: doc1 },
              { name: "Dr. James Bennett", role: "Endodontics", bio: "Expert in painless root canal therapy and tooth preservation.", img: doc2 },
              { name: "Dr. Sofia Rivera", role: "Orthodontics", bio: "Clear aligner certified, helping smiles align beautifully.", img: doc3 },
            ].map((d) => (
              <Card key={d.name} className="overflow-hidden border-border/60 hover:shadow-card transition-smooth">
                <img src={d.img} alt={d.name} loading="lazy" width={768} height={896} className="w-full aspect-[4/5] object-cover" />
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg">{d.name}</h3>
                  <p className="text-primary text-sm font-medium">{d.role}</p>
                  <p className="text-muted-foreground text-sm mt-2">{d.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
