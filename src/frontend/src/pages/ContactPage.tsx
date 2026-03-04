import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Check, Clock, MapPin, MessageSquare } from "lucide-react";
import { useState } from "react";
import { PropertySize, ServiceType } from "../backend";
import {
  WhatsAppButton,
  WhatsAppIcon,
} from "../components/shared/WhatsAppButton";
import { useActor } from "../hooks/useActor";
import { useMetaTags } from "../hooks/useMetaTags";

import { Loader2 } from "lucide-react";
import { toast } from "sonner";

// Hidden contact email - NOT rendered to DOM
const CONTACT_EMAIL = atob("aHVtcHR5ZHVtcHR5Ym9uZGNsZWFuaW5nQGdtYWlsLmNvbQ==");

const serviceOptions = [
  { label: "End of Lease Cleaning", value: ServiceType.endOfLeaseCleaning },
  { label: "Carpet Cleaning", value: ServiceType.carpetCleaning },
  { label: "Window Cleaning", value: ServiceType.windowCleaning },
  { label: "Oven Cleaning", value: ServiceType.ovenCleaning },
  { label: "Move-In Cleaning", value: ServiceType.moveInCleaning },
];

const propertySizeOptions = [
  { label: "Studio", value: PropertySize.studio },
  { label: "1 Bedroom", value: PropertySize.oneBed },
  { label: "2 Bedrooms", value: PropertySize.twoBed },
  { label: "3 Bedrooms", value: PropertySize.threeBed },
  { label: "4+ Bedrooms", value: PropertySize.fourPlusBed },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: ServiceType | "";
  address: string;
  size: PropertySize | "";
  date: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  address: "",
  size: "",
  date: "",
  message: "",
};

export function ContactPage() {
  useMetaTags({
    title:
      "Get a Free Bond Cleaning Quote in Sydney | Book Online 24/7 | Tru Bond Cleaning",
    description:
      "Get a free, fixed-price bond cleaning quote in Sydney today. WhatsApp us on 0488 841 883 or fill in our easy online form. Tru Bond Cleaning Sydney serves all suburbs — fast response, no obligation. Book your bond clean online 24/7!",
    keywords:
      "bond cleaning quote Sydney, book bond cleaning Sydney, free quote bond clean Sydney, contact bond cleaners Sydney, online booking bond clean Sydney, bond cleaning price Sydney, cheap bond cleaning quote Sydney, same day bond clean booking Sydney, end of lease quote Sydney, Tru Bond Cleaning contact Sydney",
    canonicalPath: "/contact",
    ogImage: "/assets/generated/contact-tru-bond-cleaning.dim_800x400.jpg",
  });

  const { actor } = useActor();
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Please enter your full name";
    if (!form.email.trim()) newErrors.email = "Please enter your email address";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email";
    if (!form.phone.trim()) newErrors.phone = "Please enter your phone number";
    if (!form.service)
      newErrors.service = "Please select a service" as unknown as ServiceType;
    if (!form.address.trim())
      newErrors.address = "Please enter your property address";
    if (!form.size)
      newErrors.size =
        "Please select a property size" as unknown as PropertySize;
    if (!form.date) newErrors.date = "Please select a preferred date";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const dateTime = BigInt(new Date(form.date).getTime());

      if (actor) {
        await actor.submitEnquiry(
          form.name,
          form.email,
          form.phone,
          form.service as ServiceType,
          form.address,
          form.size as PropertySize,
          dateTime,
          form.message,
        );
      }

      // Build mailto with form details
      const serviceName =
        serviceOptions.find((s) => s.value === form.service)?.label ??
        form.service;
      const sizeName =
        propertySizeOptions.find((s) => s.value === form.size)?.label ??
        form.size;

      const emailSubject = encodeURIComponent(
        `Bond Cleaning Enquiry - ${form.name}`,
      );
      const emailBody = encodeURIComponent(
        `New Bond Cleaning Enquiry\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${serviceName}\nProperty Address: ${form.address}\nProperty Size: ${sizeName}\nPreferred Date: ${form.date}\nMessage: ${form.message || "None"}\n\nSent via Tru Bond Cleaning Sydney website`,
      );

      // Trigger mailto — customer sends from their own email client
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

      setSubmitted(true);
      setForm(initialForm);
      toast.success(
        "Enquiry submitted! Your email client will open to send a confirmation.",
      );
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try WhatsApp or try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative h-56 md:h-72 overflow-hidden">
        <img
          src="/assets/generated/contact-tru-bond-cleaning.dim_800x400.jpg"
          alt="Contact Tru Bond Cleaning Sydney for a free bond cleaning quote"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">
              Get a Free Bond Cleaning Quote
            </h1>
            <p className="text-white/90 text-lg max-w-2xl">
              Fixed price. No hidden fees. 100% bond back guarantee. Message us
              now for a fast quote!
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* WhatsApp card */}
              <div className="bg-green-600 rounded-2xl p-6 text-white shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <WhatsAppIcon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">
                      Chat on WhatsApp
                    </h3>
                    <p className="text-white/80 text-sm">
                      Fastest way to get a quote
                    </p>
                  </div>
                </div>
                <p className="text-white/90 text-sm mb-5 leading-relaxed">
                  Send us a WhatsApp message and we'll get back to you within
                  minutes with a fixed-price quote. Available 7 days a week!
                </p>
                <div className="font-bold text-2xl mb-4">0488 841 883</div>
                <a
                  href="https://wa.me/61488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors w-full"
                  data-ocid="contact.whatsapp.primary_button"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat Now on WhatsApp
                </a>
              </div>

              {/* Info cards */}
              <div className="bg-teal-light rounded-2xl p-6">
                <h3 className="font-display font-bold text-navy mb-4 text-lg">
                  Why Book With Us?
                </h3>
                <ul className="space-y-3">
                  {[
                    "Fixed price — no hidden fees",
                    "100% bond back guarantee",
                    "Free re-clean if agent isn't happy",
                    "Fully insured & police checked",
                    "Eco-friendly products",
                    "Available 7 days a week",
                    "All Sydney suburbs covered",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-navy"
                    >
                      <Check className="h-4 w-4 text-teal flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-border rounded-2xl p-6 shadow-card space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">Hours</h4>
                    <p className="text-muted-foreground text-sm">
                      7 days a week, including public holidays
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">
                      Service Area
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      All Sydney suburbs, NSW
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">
                      Response Time
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      We reply within minutes via WhatsApp
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div
                  className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center shadow-card"
                  data-ocid="contact.success_state"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="h-10 w-10 text-green-600" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-navy mb-3">
                    Enquiry Received!
                  </h2>
                  <p className="text-foreground mb-4 leading-relaxed">
                    Thanks for reaching out! Your enquiry has been submitted and
                    your email client should have opened to send a confirmation.
                    We'll be in touch very soon with your fixed-price quote.
                  </p>
                  <p className="text-muted-foreground text-sm mb-6">
                    Want a faster response? Chat with us on WhatsApp!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <WhatsAppButton label="Chat on WhatsApp: 0488 841 883" />
                    <Button
                      variant="outline"
                      className="border-navy text-navy hover:bg-navy hover:text-white"
                      onClick={() => setSubmitted(false)}
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-border rounded-2xl shadow-card p-8">
                  <h2 className="font-display text-2xl font-bold text-navy mb-2">
                    Get Your Free Quote
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">
                    Fill in the form below and we'll send you a fixed-price
                    quote straight away. No hidden fees, ever.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Name */}
                    <div className="space-y-1">
                      <Label
                        htmlFor="name"
                        className="text-navy font-semibold text-sm"
                      >
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="e.g. Sarah Thompson"
                        value={form.name}
                        onChange={(e) => setField("name", e.target.value)}
                        className={errors.name ? "border-destructive" : ""}
                        data-ocid="contact.name.input"
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p className="text-destructive text-xs">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email + Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label
                          htmlFor="email"
                          className="text-navy font-semibold text-sm"
                        >
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com.au"
                          value={form.email}
                          onChange={(e) => setField("email", e.target.value)}
                          className={errors.email ? "border-destructive" : ""}
                          data-ocid="contact.email.input"
                          autoComplete="email"
                        />
                        {errors.email && (
                          <p className="text-destructive text-xs">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <Label
                          htmlFor="phone"
                          className="text-navy font-semibold text-sm"
                        >
                          Phone Number{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="04xx xxx xxx"
                          value={form.phone}
                          onChange={(e) => setField("phone", e.target.value)}
                          className={errors.phone ? "border-destructive" : ""}
                          data-ocid="contact.phone.input"
                          autoComplete="tel"
                        />
                        {errors.phone && (
                          <p className="text-destructive text-xs">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Service */}
                    <div className="space-y-1">
                      <Label
                        htmlFor="service"
                        className="text-navy font-semibold text-sm"
                      >
                        Service Required{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={form.service}
                        onValueChange={(val) =>
                          setField("service", val as ServiceType)
                        }
                      >
                        <SelectTrigger
                          id="service"
                          className={errors.service ? "border-destructive" : ""}
                          data-ocid="contact.service.select"
                        >
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service && (
                        <p className="text-destructive text-xs">
                          {String(errors.service)}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <div className="space-y-1">
                      <Label
                        htmlFor="address"
                        className="text-navy font-semibold text-sm"
                      >
                        Property Address{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="123 Example St, Parramatta NSW 2150"
                        value={form.address}
                        onChange={(e) => setField("address", e.target.value)}
                        className={errors.address ? "border-destructive" : ""}
                        data-ocid="contact.address.input"
                        autoComplete="street-address"
                      />
                      {errors.address && (
                        <p className="text-destructive text-xs">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* Size + Date */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label
                          htmlFor="size"
                          className="text-navy font-semibold text-sm"
                        >
                          Property Size{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={form.size}
                          onValueChange={(val) =>
                            setField("size", val as PropertySize)
                          }
                        >
                          <SelectTrigger
                            id="size"
                            className={errors.size ? "border-destructive" : ""}
                            data-ocid="contact.size.select"
                          >
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent>
                            {propertySizeOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.size && (
                          <p className="text-destructive text-xs">
                            {String(errors.size)}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <Label
                          htmlFor="date"
                          className="text-navy font-semibold text-sm"
                        >
                          Preferred Date{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="date"
                          type="date"
                          value={form.date}
                          onChange={(e) => setField("date", e.target.value)}
                          min={new Date().toISOString().split("T")[0]}
                          className={errors.date ? "border-destructive" : ""}
                          data-ocid="contact.date.input"
                        />
                        {errors.date && (
                          <p className="text-destructive text-xs">
                            {errors.date}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <Label
                        htmlFor="message"
                        className="text-navy font-semibold text-sm"
                      >
                        Additional Information (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us anything else we should know — e.g. furnished, pets, specific areas of concern..."
                        value={form.message}
                        onChange={(e) => setField("message", e.target.value)}
                        rows={4}
                        data-ocid="contact.message.textarea"
                      />
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-navy hover:bg-navy-dark text-white font-bold py-4 rounded-xl text-base"
                      data-ocid="contact.submit_button"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting Enquiry...
                        </>
                      ) : (
                        "Submit Enquiry — Get My Free Quote"
                      )}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      By submitting this form you agree to be contacted about
                      your bond cleaning enquiry. Your information is kept
                      private and secure.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-teal-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-navy mb-4">
            Prefer to Chat Directly?
          </h2>
          <p className="text-foreground mb-6 max-w-xl mx-auto">
            Skip the form and message us straight on WhatsApp. We reply within
            minutes and can give you a fixed-price quote on the spot.
          </p>
          <WhatsAppButton
            size="lg"
            label="WhatsApp Us Now: 0488 841 883"
            data-ocid="contact.whatsapp.primary_button"
          />
        </div>
      </section>
    </div>
  );
}
