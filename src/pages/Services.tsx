import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

const Services = () => {
  return (
    <>
      <section className="gradient-hero">
        <div className="container py-20 text-center max-w-3xl">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs">Services</p>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl mt-3">
            Care for every <span className="text-primary">smile</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">From routine checkups to advanced cosmetic procedures.</p>
        </div>
      </section>

      <section className="container py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-7 h-full border-border/60 hover:border-primary/30 hover:shadow-card transition-smooth group flex flex-col">
                <div className="size-14 rounded-2xl bg-secondary text-primary flex items-center justify-center mb-5 group-hover:gradient-primary group-hover:text-primary-foreground transition-smooth">
                  <s.icon className="size-7" />
                </div>
                <h3 className="font-display font-bold text-xl">{s.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed flex-1">{s.description}</p>
                <Link to="/book" className="mt-5 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
                  Book this service <ArrowRight className="size-4" />
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Button asChild variant="hero" size="lg">
            <Link to="/book">Book your appointment</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Services;
