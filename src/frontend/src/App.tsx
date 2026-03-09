import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitInquiry } from "@/hooks/useQueries";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplets,
  Flower2,
  Gem,
  Hand,
  Heart,
  Loader2,
  MapPin,
  Menu,
  Palette,
  Phone,
  Scissors,
  Shield,
  Sparkles,
  Star,
  UserCircle2,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

/* ============================================================
   CONSTANTS
   ============================================================ */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Scissors,
    label: "Hair Cut & Styling",
    desc: "Precision cuts and trend-forward styling for all hair types.",
  },
  {
    icon: Palette,
    label: "Hair Colouring",
    desc: "Vibrant balayage, highlights, and full colour transformations.",
  },
  {
    icon: Sparkles,
    label: "Facial & Skin Care",
    desc: "Rejuvenating facials tailored to your skin's unique needs.",
  },
  {
    icon: Heart,
    label: "Bridal Makeup",
    desc: "Breathtaking bridal looks that celebrate your special day.",
  },
  {
    icon: Flower2,
    label: "Threading & Waxing",
    desc: "Smooth, precise hair removal for flawless results.",
  },
  {
    icon: Hand,
    label: "Manicure & Pedicure",
    desc: "Luxurious nail care treatments for hands and feet.",
  },
  {
    icon: Droplets,
    label: "Hair Spa & Treatment",
    desc: "Deep conditioning therapies for healthy, lustrous hair.",
  },
  {
    icon: UserCircle2,
    label: "Men's Grooming",
    desc: "Expert cuts, beard shaping, and grooming services for men.",
  },
];

const HIGHLIGHTS = [
  {
    icon: Award,
    title: "Expert Stylists",
    desc: "Trained professionals with years of industry experience.",
  },
  {
    icon: Gem,
    title: "Premium Products",
    desc: "We use only top-grade, salon-quality beauty products.",
  },
  {
    icon: Shield,
    title: "Hygienic Environment",
    desc: "Strict hygiene standards maintained at every station.",
  },
  {
    icon: Users,
    title: "Unisex Services",
    desc: "Comprehensive beauty services for both men and women.",
  },
];

const GALLERY = [
  {
    src: "/assets/generated/salon-hair.dim_600x400.jpg",
    caption: "Hair Styling",
  },
  {
    src: "/assets/generated/salon-facial.dim_600x400.jpg",
    caption: "Facial Treatment",
  },
  {
    src: "/assets/generated/salon-bridal.dim_600x400.jpg",
    caption: "Bridal Makeup",
  },
];

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener for glass effect
  if (typeof window !== "undefined") {
    window.addEventListener(
      "scroll",
      () => {
        setScrolled(window.scrollY > 40);
      },
      { passive: true },
    );
  }

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-lg"
          : "bg-charcoal/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2 group focus-visible:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
              <Scissors className="w-4 h-4 text-charcoal" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold text-cream tracking-wide">
                Alpha Beauty
              </div>
              <div className="text-[10px] text-gold tracking-widest uppercase">
                Unisex Salon
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-cream/80 hover:text-gold text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Button
              size="sm"
              onClick={() => handleNavClick("#contact")}
              className="bg-gold text-charcoal hover:bg-gold-light font-semibold px-4 shadow-gold transition-all duration-200"
            >
              Book Now
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden text-cream p-2 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-charcoal border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-cream/80 hover:text-gold py-2.5 px-3 rounded-md text-sm font-medium tracking-wide transition-colors hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="mt-2 bg-gold text-charcoal hover:bg-gold-light font-semibold"
                onClick={() => handleNavClick("#contact")}
              >
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function HeroSection() {
  const handleBookClick = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/salon-hero.dim_1200x600.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay — layered for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-20">
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 text-gold text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm"
        >
          <Scissors className="w-3 h-3" />
          Davanagere's Premier Beauty Destination
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-4"
        >
          Alpha Beauty <span className="gold-shimmer">Unisex Salon</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-display italic text-xl sm:text-2xl text-cream/80 mb-6"
        >
          Your Beauty, Our Passion
        </motion.p>

        {/* Rating */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i <= 4 ? "fill-gold text-gold" : "fill-gold/50 text-gold/50"}`}
              />
            ))}
          </div>
          <span className="text-cream font-semibold">4.8</span>
          <span className="text-cream/60 text-sm">· 5,100+ reviews</span>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button
            size="lg"
            data-ocid="hero.primary_button"
            onClick={handleBookClick}
            className="bg-gold text-charcoal hover:bg-gold-light font-semibold text-base px-8 py-3 shadow-gold-lg transition-all duration-300 hover:scale-105"
          >
            Book Appointment
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() =>
              document
                .querySelector("#services")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="border-cream/50 text-cream hover:bg-cream/10 hover:border-cream font-medium text-base px-8 py-3 transition-all duration-300"
          >
            Our Services
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-1 text-cream/40"
        >
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-sm tracking-widest uppercase mb-3">
            Our Story
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
            Beauty With Purpose
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="max-w-2xl mx-auto text-muted-foreground text-base sm:text-lg leading-relaxed">
            Welcome to{" "}
            <strong className="text-charcoal font-semibold">
              Alpha Beauty Unisex Salon
            </strong>
            , Davanagere's trusted beauty destination with over{" "}
            <strong className="text-gold">5,100 happy clients</strong>. Located
            in the heart of Kuvempu Nagar at Shankar Plaza, we offer premium
            beauty services for men and women in a relaxing, hygienic
            environment. Our team of skilled professionals is dedicated to
            making every visit a luxurious, confidence-boosting experience.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-gold/10 hover:border-gold/30 text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                <h.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-display font-bold text-charcoal text-lg mb-2">
                {h.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {h.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 bg-charcoal rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {[
            { value: "5,100+", label: "Happy Clients" },
            { value: "4.8 ★", label: "Average Rating" },
            { value: "8+", label: "Services Offered" },
            { value: "9:30 PM", label: "Open Until Daily" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl sm:text-3xl font-bold text-gold mb-1">
                {stat.value}
              </div>
              <div className="text-cream/60 text-sm tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   SERVICES
   ============================================================ */
function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-sm tracking-widest uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
            Our Services
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-muted-foreground text-base leading-relaxed">
            From everyday grooming to wedding-day glam — we have everything you
            need under one roof.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.label}
              data-ocid={`services.item.${i + 1}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-gold/10 hover:border-gold/40 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 group-hover:bg-gold flex items-center justify-center mb-4 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-gold group-hover:text-charcoal transition-colors duration-300" />
              </div>
              <h3 className="font-display font-bold text-charcoal text-base mb-2 leading-snug">
                {service.label}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   GALLERY
   ============================================================ */
function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-charcoal overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-sm tracking-widest uppercase mb-3">
            Our Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
            Gallery
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-cream/60 text-base leading-relaxed">
            A glimpse into the transformations we create every day.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {GALLERY.map((item, i) => (
            <motion.div
              key={item.caption}
              data-ocid={`gallery.item.${i + 1}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-2xl aspect-[3/2] cursor-default"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Caption overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 w-full">
                  <span className="text-cream font-display font-semibold text-lg">
                    {item.caption}
                  </span>
                  <div className="w-8 h-0.5 bg-gold mt-1 rounded-full" />
                </div>
              </div>
              {/* Always-visible label on mobile */}
              <div className="sm:hidden absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/70 to-transparent p-3">
                <span className="text-cream font-semibold text-sm">
                  {item.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT
   ============================================================ */
function ContactSection() {
  const { mutate, isPending, isSuccess, isError, reset } = useSubmitInquiry();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(
      {
        name: formData.name,
        phoneNumber: formData.phone,
        message: formData.message,
      },
      {
        onSuccess: () => {
          toast.success("Inquiry sent! We'll be in touch soon.");
          setFormData({ name: "", phone: "", message: "" });
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-sm tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
            Book Your Visit
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-muted-foreground text-base leading-relaxed">
            Send us a message and we'll confirm your appointment. Walk-ins are
            always welcome!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-2xl shadow-card p-7 sm:p-9 border border-gold/10"
          >
            <h3 className="font-display text-xl font-bold text-charcoal mb-6">
              Send an Inquiry
            </h3>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center gap-4 py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9 text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-charcoal text-xl">
                      Inquiry Received!
                    </p>
                    <p className="text-muted-foreground mt-1 text-sm">
                      We'll contact you shortly to confirm your appointment.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 border-gold/40 text-gold hover:bg-gold/5"
                    onClick={reset}
                  >
                    Send Another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-5"
                >
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-charcoal font-medium text-sm"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      data-ocid="contact.name.input"
                      placeholder="Your name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="border-border focus:border-gold focus:ring-gold/30 bg-cream/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-charcoal font-medium text-sm"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      data-ocid="contact.phone.input"
                      placeholder="+91 XXXXX XXXXX"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="border-border focus:border-gold focus:ring-gold/30 bg-cream/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-charcoal font-medium text-sm"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      data-ocid="contact.message.textarea"
                      placeholder="Tell us about the service you're interested in..."
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="border-border focus:border-gold focus:ring-gold/30 bg-cream/50 resize-none"
                    />
                  </div>

                  {isError && (
                    <div
                      data-ocid="contact.error_state"
                      className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm"
                    >
                      Something went wrong. Please try again or call us
                      directly.
                    </div>
                  )}

                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={isPending}
                    className="bg-gold text-charcoal hover:bg-gold-light font-semibold py-3 shadow-gold transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isPending ? (
                      <>
                        <Loader2
                          className="mr-2 w-4 h-4 animate-spin"
                          data-ocid="contact.loading_state"
                        />
                        Sending...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Business Info */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl shadow-card p-6 border border-gold/10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1.5">
                    Our Location
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    SHANKAR PLAZA, 3rd Cross Road,
                    <br />
                    MCC B Block, Anjaneya Badavane,
                    <br />
                    Kuvempu Nagar, Davanagere,
                    <br />
                    Karnataka 577004
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl shadow-card p-6 border border-gold/10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1.5">
                    Call Us
                  </h4>
                  <a
                    href="tel:08192225588"
                    className="text-gold font-semibold text-base hover:text-gold-dark transition-colors"
                  >
                    081922 25588
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">
                    Available during business hours
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl shadow-card p-6 border border-gold/10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1.5">Hours</h4>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-emerald-600 font-semibold text-sm">
                      Open Now
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">
                    Open Daily · Closes 9:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder with address badge */}
            <div className="bg-charcoal rounded-2xl overflow-hidden h-40 relative flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 50%, oklch(0.65 0.12 72) 0%, transparent 70%)",
                }}
              />
              <div className="text-center text-cream/70 z-10">
                <MapPin className="w-8 h-8 text-gold mx-auto mb-2 opacity-80" />
                <p className="text-sm font-medium">Kuvempu Nagar, Davanagere</p>
                <p className="text-xs text-cream/40 mt-0.5">Karnataka 577004</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-charcoal text-cream/70 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                <Scissors className="w-4 h-4 text-charcoal" />
              </div>
              <div>
                <div className="font-display font-bold text-cream text-sm">
                  Alpha Beauty Unisex Salon
                </div>
              </div>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed max-w-xs">
              Davanagere's trusted beauty destination — where expertise meets
              elegance.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-display font-semibold text-cream text-sm mb-3">
              Contact
            </h5>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-cream/60">
                  SHANKAR PLAZA, 3rd Cross Rd, Kuvempu Nagar, Davanagere —
                  577004
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:08192225588"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  081922 25588
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-cream/60">
                  Open Daily · Closes 9:30 PM
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-display font-semibold text-cream text-sm mb-3">
              Quick Links
            </h5>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-cream/60 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <p>
            © {year} Alpha Beauty Unisex Salon, Davanagere. All rights reserved.
          </p>
          <p>
            Built with <span className="text-gold">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/70 hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   APP ROOT
   ============================================================ */
export default function App() {
  return (
    <>
      <Toaster richColors position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
