"use client";

import { useState } from "react";
import Link from "next/link";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ServiceRequestPage() {
  const [form, setForm] = useState({
    requestType: "",
    category: "",
    preferredDate: "",
    preferredTime: "",
    product: "",
    serialNumber: "",
    location: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.requestType || !form.category || !form.description) {
      setError("Please fill in the required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+234 800 000 0000",
          service: `Service Request — ${form.requestType} (${form.category})`,
          message: `Preferred: ${form.preferredDate || "any date"} ${form.preferredTime || ""}\nProduct: ${form.product || "n/a"}\nSerial: ${form.serialNumber || "n/a"}\nLocation: ${form.location || "n/a"}\n\n${form.description}`,
        }),
      });
    } catch {
      // best-effort notification
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <CheckCircle2 className="w-12 h-12 text-brand-primary mx-auto mb-4" />
        <h1 className="text-xl font-bold text-brand-dark mb-2">Service request submitted</h1>
        <p className="text-gray-500 mb-6">
          We&apos;ve received your request and will reach out to confirm a time.
        </p>
        <Link href="/portal/support" className="text-brand-primary font-semibold hover:underline text-sm">
          ← Back to Support Center
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/portal/support" className="hover:text-brand-primary">Support</Link> / Service Request
      </nav>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Service Request</h1>
      <p className="text-gray-500 mb-6">Request a field service or installation.</p>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        {error && <p className="bg-red-50 text-red-700 text-sm rounded-md px-3 py-2">{error}</p>}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Request Type *</label>
          <select name="requestType" value={form.requestType} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary">
            <option value="">Select request type</option>
            <option value="Installation">Installation</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Repair">Repair</option>
            <option value="Inspection">Inspection</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Service Category *</label>
          <select name="category" value={form.category} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary">
            <option value="">Select category</option>
            <option value="Equipment Issue">Equipment Issue</option>
            <option value="Monitoring">Monitoring</option>
            <option value="Battery">Battery</option>
            <option value="Panels">Panels</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
            <Input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
            <select name="preferredTime" value={form.preferredTime} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary">
              <option value="">Select time</option>
              <option value="Morning">Morning (8am – 12pm)</option>
              <option value="Afternoon">Afternoon (12pm – 4pm)</option>
              <option value="Evening">Evening (4pm – 6pm)</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
            <Input name="product" value={form.product} onChange={handleChange} placeholder="e.g. 5KVA Inverter" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Serial Number</label>
            <Input name="serialNumber" value={form.serialNumber} onChange={handleChange} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <Input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Lagos, Nigeria" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <Textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe the issue or service you need" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photos (Optional)</label>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center text-xs text-gray-400">
            <UploadCloud className="w-6 h-6 mx-auto mb-2 text-gray-300" />
            Drag &amp; drop files here or click to browse
          </div>
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Request"}
        </Button>
      </form>
    </div>
  );
}
