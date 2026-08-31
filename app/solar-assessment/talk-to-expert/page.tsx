"use client";

import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function TalkToExpertPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    needFor: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          service: `Solar Assessment — ${formData.needFor || "General"}`,
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold text-brand-dark mb-2">
            Speak With A Solar Expert
          </h1>
          <p className="text-sm text-gray-600 mb-8">
            Our experts are ready to help you find the perfect solar solution.
          </p>

          <div className="space-y-5 mb-8">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400">Call Us</p>
                <p className="text-sm font-medium text-brand-dark">+234 800 000 0000</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400">WhatsApp</p>
                <p className="text-sm font-medium text-brand-dark">+234 800 000 0000</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400">Email Us</p>
                <p className="text-sm font-medium text-brand-dark">hello@eljards.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-gray-400">Office Address</p>
                <p className="text-sm font-medium text-brand-dark">
                  123 Business Avenue, Lagos, Nigeria
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-gray-50 rounded-lg p-4 text-xs text-gray-500">
            <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
            We typically respond within 15 minutes during business hours (Mon–Fri
            8:00 AM – 5:00 PM, Sat 9:00 AM – 2:00 PM).
          </div>
        </div>

        <div className="md:col-span-3">
          {submitted ? (
            <div className="bg-brand-primary-light border border-brand-primary/30 rounded-xl p-8 text-center">
              <h2 className="text-lg font-bold text-brand-primary-dark mb-2">
                Thank you!
              </h2>
              <p className="text-sm text-gray-700">
                We&apos;ve received your message and will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              {error && (
                <p className="bg-red-50 text-red-700 text-sm rounded-md px-3 py-2">{error}</p>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <Input name="fullName" value={formData.fullName} onChange={handleChange} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <Input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <Input name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">I need solar for *</label>
                <select
                  name="needFor"
                  value={formData.needFor}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                  <option value="">Select one</option>
                  <option value="Home">Home</option>
                  <option value="Business">Business</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">How can we help?</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  placeholder="Tell us about your needs..."
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Message →"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
