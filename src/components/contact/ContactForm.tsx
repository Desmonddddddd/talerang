"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeInUp, scaleIn, viewportOnce } from "@/lib/motion";
import { Button } from "@/components/ui/Button";

/* ── Types ── */

interface FormData {
  name: string;
  email: string;
  phone: string;
  type: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  type?: string;
  message?: string;
}

/* ── Helpers ── */

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.type) errors.type = "Please select who you are";
  if (!data.message.trim()) {
    errors.message = "Message is required";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters";
  }
  return errors;
}

/* ── Field wrapper ── */

const inputBase = cn(
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-slate-light",
  "transition-all duration-200",
  "focus:border-amber focus:ring-1 focus:ring-amber/30 focus:outline-none",
  "disabled:opacity-50 disabled:cursor-not-allowed"
);

/* ── Component ── */

function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const newErrors = validate(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
  }

  /* ── Success state ── */
  if (submitted) {
    return (
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center rounded-2xl border border-border bg-white p-10 text-center sm:p-14"
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-teal/10">
          <CheckCircle className="h-8 w-8 text-teal" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-charcoal">
          Thank you!
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate">
          We&apos;ll get back to you within 24 hours. In the meantime, feel free
          to explore our programs.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-6"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", phone: "", type: "", message: "" });
          }}
        >
          Send another message
        </Button>
      </motion.div>
    );
  }

  /* ── Form ── */
  return (
    <motion.form
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-white p-6 sm:p-8"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Name <span className="text-amber">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          disabled={loading}
          className={cn(inputBase, errors.name && "border-red-400 focus:border-red-400 focus:ring-red-400/30")}
        />
        <AnimatePresence>
          {errors.name && (
            <motion.p
              id="contact-name-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-1.5 text-xs text-red-500"
            >
              {errors.name}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Email <span className="text-amber">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          disabled={loading}
          className={cn(inputBase, errors.email && "border-red-400 focus:border-red-400 focus:ring-red-400/30")}
        />
        <AnimatePresence>
          {errors.email && (
            <motion.p
              id="contact-email-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-1.5 text-xs text-red-500"
            >
              {errors.email}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="contact-phone"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Phone
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={formData.phone}
          onChange={handleChange}
          disabled={loading}
          className={inputBase}
        />
      </div>

      {/* Type */}
      <div>
        <label
          htmlFor="contact-type"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          I am a <span className="text-amber">*</span>
        </label>
        <select
          id="contact-type"
          name="type"
          aria-required="true"
          aria-invalid={!!errors.type}
          aria-describedby={errors.type ? "contact-type-error" : undefined}
          value={formData.type}
          onChange={handleChange}
          disabled={loading}
          className={cn(
            inputBase,
            "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10",
            !formData.type && "text-slate-light",
            errors.type && "border-red-400 focus:border-red-400 focus:ring-red-400/30"
          )}
        >
          <option value="" disabled>
            Select one…
          </option>
          <option value="student">Student</option>
          <option value="corporate">Corporate</option>
          <option value="school">School</option>
          <option value="other">Other</option>
        </select>
        <AnimatePresence>
          {errors.type && (
            <motion.p
              id="contact-type-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-1.5 text-xs text-red-500"
            >
              {errors.type}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Message <span className="text-amber">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Tell us how we can help…"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          disabled={loading}
          className={cn(
            inputBase,
            "resize-none",
            errors.message && "border-red-400 focus:border-red-400 focus:ring-red-400/30"
          )}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p
              id="contact-message-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-1.5 text-xs text-red-500"
            >
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        icon={Send}
        loading={loading}
        className="w-full"
      >
        {loading ? "Sending…" : "Send Message"}
      </Button>
    </motion.form>
  );
}

export { ContactForm };
