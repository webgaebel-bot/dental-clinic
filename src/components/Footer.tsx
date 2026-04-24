import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/40 border-t border-border mt-24">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="size-9 rounded-xl gradient-primary flex items-center justify-center">
              <Sparkles className="size-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">Brightsmile Dental</span>
          </div>
          <p className="text-muted-foreground max-w-md">
            Modern, compassionate dental care for the whole family. Your smile is our priority.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link to="/book" className="hover:text-primary">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 text-primary" /> 245 Wellness Ave, Suite 200, San Francisco, CA</li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-primary" /> (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-primary" /> hello@brightsmile.dental</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Brightsmile Dental. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
