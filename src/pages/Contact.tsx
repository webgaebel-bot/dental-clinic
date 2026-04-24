import { motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    // Simulate send (no email backend wired for general contact)
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    setSent(true);
    toast.success("Message received — we'll be in touch!");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <section className="gradient-hero">
        <div className="container py-20 text-center max-w-3xl">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs">Contact</p>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl mt-3">
            Get in <span className="text-primary">touch</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">Visit us, call us, or send a message — we're here to help.</p>
        </div>
      </section>

      <section className="container py-20 grid lg:grid-cols-5 gap-10">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-4">
          {[
            { icon: MapPin, title: "Address", text: "245 Wellness Ave, Suite 200\nSan Francisco, CA 94102" },
            { icon: Phone, title: "Phone", text: "(555) 123-4567" },
            { icon: Mail, title: "Email", text: "hello@brightsmile.dental" },
            { icon: Clock, title: "Hours", text: "Mon–Fri: 8am – 6pm\nSat: 9am – 2pm" },
          ].map((c) => (
            <Card key={c.title} className="p-5 flex gap-4 border-border/60">
              <div className="size-11 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                <c.icon className="size-5" />
              </div>
              <div>
                <h3 className="font-display font-bold">{c.title}</h3>
                <p className="text-muted-foreground text-sm whitespace-pre-line">{c.text}</p>
              </div>
            </Card>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-3">
          <Card className="p-7 border-border/60">
            <h2 className="font-display font-bold text-2xl">Send us a message</h2>
            {sent ? (
              <div className="mt-6 p-6 rounded-xl bg-secondary/60 flex items-start gap-3">
                <CheckCircle2 className="size-6 text-primary shrink-0" />
                <div>
                  <p className="font-semibold">Message received!</p>
                  <p className="text-muted-foreground text-sm">We'll get back to you within 1 business day.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required maxLength={100} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required maxLength={1000} rows={5} className="mt-1.5" />
                </div>
                <Button type="submit" variant="hero" disabled={submitting}>
                  {submitting ? "Sending…" : "Send message"}
                </Button>
              </form>
            )}
          </Card>
        </motion.div>
      </section>

      <section className="container pb-20">
        <Card className="overflow-hidden border-border/60">
          <iframe
            title="Clinic location"
            src="https://www.google.com/maps?q=San+Francisco+CA&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block"
          />
        </Card>
      </section>
    </>
  );
};

export default Contact;
