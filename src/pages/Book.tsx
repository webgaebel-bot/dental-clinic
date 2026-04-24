import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Calendar } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { services } from "@/data/services";
import { supabase } from "@/integrations/supabase/client";

const bookingSchema = z.object({
  full_name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(7, "Valid phone required").max(20),
  email: z.string().trim().email("Invalid email").max(255),
  service: z.string().min(1, "Please select a service"),
  preferred_date: z.string().min(1, "Date required"),
  preferred_time: z.string().min(1, "Time required"),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

const times = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

const Book = () => {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("");
  const [time, setTime] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      full_name: String(fd.get("full_name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      service,
      preferred_date: String(fd.get("preferred_date") ?? ""),
      preferred_time: time,
      notes: String(fd.get("notes") ?? ""),
    };
    const parsed = bookingSchema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("submit-booking", {
        body: parsed.data,
      });
      if (error) throw error;
      setSent(true);
      toast.success("Appointment request sent!");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="gradient-hero">
        <div className="container py-16 text-center max-w-2xl">
          <Calendar className="size-10 text-primary mx-auto" />
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mt-3">
            Book your appointment
          </h1>
          <p className="mt-4 text-muted-foreground">
            Fill in your details and we'll confirm your visit within a few hours.
          </p>
        </div>
      </section>

      <section className="container py-16 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-7 md:p-10 border-border/60 shadow-card">
            {sent ? (
              <div className="text-center py-10">
                <div className="size-16 rounded-full bg-secondary mx-auto flex items-center justify-center mb-4">
                  <CheckCircle2 className="size-9 text-primary" />
                </div>
                <h2 className="font-display font-bold text-3xl">Appointment requested!</h2>
                <p className="text-muted-foreground mt-3 max-w-md mx-auto">
                  Your appointment request has been sent. We will contact you shortly to confirm.
                </p>
                <Button onClick={() => setSent(false)} variant="outline" className="mt-6">
                  Book another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="full_name">Full name *</Label>
                    <Input id="full_name" name="full_name" required maxLength={100} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" name="phone" type="tel" required maxLength={20} className="mt-1.5" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" required maxLength={255} className="mt-1.5" />
                </div>

                <div>
                  <Label>Service *</Label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((s) => (
                        <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="preferred_date">Preferred date *</Label>
                    <Input id="preferred_date" name="preferred_date" type="date" min={today} required className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Preferred time *</Label>
                    <Select value={time} onValueChange={setTime}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Pick a time" />
                      </SelectTrigger>
                      <SelectContent>
                        {times.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Additional notes</Label>
                  <Textarea id="notes" name="notes" maxLength={1000} rows={4} className="mt-1.5" placeholder="Anything we should know?" />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
                  {submitting ? "Submitting…" : "Request appointment"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree to be contacted regarding your appointment.
                </p>
              </form>
            )}
          </Card>
        </motion.div>
      </section>
    </>
  );
};

export default Book;
