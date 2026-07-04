"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    // Validate Nigerian phone number
    const cleanedPhone = formData.phone.replace(/\D/g, "");
    const isValidNigerianNumber = /^0\d{10}$/.test(cleanedPhone);
    if (!isValidNigerianNumber) {
      setError("Please enter a valid Nigerian phone number starting with 0 (e.g., 08012345678).");
      setIsSubmitting(false);
      return;
    }

    // Validate email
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
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess("Thank you! Your message has been sent. You'll receive a confirmation email shortly.");
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } catch (err) {
      setError("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true }}
      className="max-w-md mx-auto p-6 sm:p-8 bg-white rounded-lg shadow-md border border-gray-200"
    >
      <motion.h2
        className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6 text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Get in Touch with Eljards
      </motion.h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600"
            aria-label="Your Name"
          />
        </div>

        <div>
          <Input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600"
            aria-label="Your Email"
          />
        </div>

        <div>
          <Input
            type="tel"
            name="phone"
            placeholder="Phone Number (e.g., 08012345678)"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600"
            aria-label="Your Phone Number"
          />
        </div>

        <div>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="w-full border-gray-300 rounded-lg p-2 text-gray-700 focus:ring-blue-600 focus:border-blue-600"
            aria-label="Select Service"
          >
            <option value="" disabled>
              Select Service
            </option>
            <option value="Solar Solutions">Solar Solutions</option>
            <option value="Business Consulting">Business Consulting</option>
          </select>
        </div>

        <div>
          <Textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600"
            aria-label="Your Message"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-600">{success}</p>}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-lg px-6 py-3 text-sm font-medium hover:bg-blue-700 transition-colors"
            disabled={isSubmitting}
            aria-label="Submit Contact Form"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}