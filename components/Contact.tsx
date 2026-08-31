"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    const cleanedPhone = formData.phone.replace(/\D/g, "");
    const isValidNigerianNumber = /^0\d{10}$/.test(cleanedPhone);
    if (!isValidNigerianNumber) {
      setError("Please enter a valid Nigerian phone number starting with 0 (e.g., 08012345678).");
      setIsSubmitting(false);
      return;
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    if (!isValidEmail) {
      setError("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          service: formData.service || "General Enquiry",
        }),
      });

      if (response.ok) {
        setSuccess("Thank you! Your message has been sent. You'll receive a confirmation email shortly.");
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } catch {
      setError("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-3">Get In Touch</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          We&apos;re here to answer your questions and provide the best solutions for
          you.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-10 mb-12">
        <div className="md:col-span-2 space-y-5">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Phone</p>
              <p className="text-sm font-medium text-brand-dark">+234 800 000 0000</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Email</p>
              <p className="text-sm font-medium text-brand-dark">hello@eljards.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Address</p>
              <p className="text-sm font-medium text-brand-dark">
                123 Business Avenue, Lagos, Nigeria
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Hours</p>
              <p className="text-sm font-medium text-brand-dark">
                Mon – Fri: 8:00 AM – 5:00 PM
                <br />
                Sat: 9:00 AM – 2:00 PM
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="md:col-span-3 bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          {error && <p className="bg-red-50 text-red-700 text-sm rounded-md px-3 py-2">{error}</p>}
          {success && <p className="bg-brand-primary-light text-brand-primary-dark text-sm rounded-md px-3 py-2">{success}</p>}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <Input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="08012345678" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <Input name="service" value={formData.service} onChange={handleChange} placeholder="What's this about?" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              required
              placeholder="How can we help you?"
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>

      <div className="rounded-xl overflow-hidden border border-gray-200 h-72">
        <iframe
          title="Eljards office location"
          src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
