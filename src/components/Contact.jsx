"use client";

import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

const contactEmail = "it@advancedhospital.co.in";
const clinicPhone = "+918149959077";
const hospitalPhone = "+919162100916";

const emptyValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function validateField(field, value) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return "This field is required.";
  }

  if (field === "name" && trimmedValue.length < 2) {
    return "Enter your name using at least 2 characters.";
  }

  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) {
    return "Enter a valid email address.";
  }

  if (field === "phone") {
    const compactNumber = trimmedValue.replace(/[\s().-]/g, "");
    const digits = compactNumber.replace(/\D/g, "");

    if (!/^\+?\d+$/.test(compactNumber) || digits.length < 7 || digits.length > 15) {
      return "Enter a valid phone number with 7 to 15 digits.";
    }
  }

  if (field === "message" && trimmedValue.length < 10) {
    return "Please enter at least 10 characters.";
  }

  if (field === "message" && trimmedValue.length > 1200) {
    return "Keep your message under 1,200 characters.";
  }

  return "";
}

function ContactIcon({ name }) {
  const paths = {
    phone: (
      <path d="M7.5 3.5h-3A1.5 1.5 0 0 0 3 5c0 8.8 7.2 16 16 16a1.5 1.5 0 0 0 1.5-1.5v-3l-4.2-1.4-2 2a14 14 0 0 1-6.4-6.4l2-2L8.5 3.5h-1Z" />
    ),
    email: (
      <>
        <rect height="16" rx="2" width="20" x="2" y="4" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p className="mt-1.5 text-sm font-medium text-red-600" id={id}>
      {message}
    </p>
  );
}

export default function Contact() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast || toast.type === "success") return undefined;

    const timeoutId = window.setTimeout(() => setToast(null), 6500);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    if (touched[name]) {
      setErrors((current) => ({
        ...current,
        [name]: validateField(name, value),
      }));
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, value),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = Object.fromEntries(
      Object.entries(values)
        .map(([field, value]) => [field, validateField(field, value)])
        .filter(([, error]) => error),
    );
    setErrors(nextErrors);
    setTouched(
      Object.fromEntries(Object.keys(values).map((field) => [field, true])),
    );

    const invalidFields = Object.keys(nextErrors);
    if (invalidFields.length) {
      setToast({
        type: "error",
        message: "Please correct the highlighted fields before continuing.",
      });
      document.getElementById(invalidFields[0])?.focus();
      return;
    }

    const emailBody = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      "",
      "Message:",
      values.message.trim(),
    ].join("\n");
    const emailLink = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `Website enquiry from ${values.name.trim()}`,
    )}&body=${encodeURIComponent(emailBody)}`;

    setToast({
      type: "success",
      message:
        "Your details are ready. Open your email app to send the message to the hospital.",
      actionHref: emailLink,
      actionLabel: "Open email app",
    });
  }

  function getFieldProps(field) {
    return {
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
      "aria-invalid": Boolean(errors[field]),
      id: field,
      name: field,
      onBlur: handleBlur,
      onChange: handleChange,
      required: true,
      value: values[field],
    };
  }

  function fieldClass(field) {
    return `mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-slate-200 focus:border-brand focus:ring-brand/10"
    }`;
  }

  return (
    <section
      aria-labelledby="contact-title"
      className="scroll-mt-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-12 sm:py-16 lg:py-20"
      id="contact"
    >
      <div className="site-container">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
            Get in touch
          </p>
          <h2
            className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            id="contact-title"
          >
            Contact Us
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Contact Advanced Superspeciality Hospital for enquiries or
            directions.
          </p>
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="space-y-5">
            <Reveal className="rounded-3xl border border-white bg-white p-5 shadow-sm sm:p-7">
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Clinic Contact Details
              </h3>

              <div className="mt-5 space-y-5">
                {/* Clinic Phone */}
                <a
                  className="group flex items-start gap-4 rounded-xl"
                  href={`tel:${clinicPhone}`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <ContactIcon name="phone" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Clinic Phone
                    </span>
                    <span className="mt-1 block font-semibold text-slate-800">
                      081499 59077
                    </span>
                  </span>
                </a>

                {/* Clinic Address */}
                <a
                  className="group flex items-start gap-4 rounded-xl"
                  href="https://maps.app.goo.gl/NcLeyAQwyJvBD8MU9"
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <ContactIcon name="location" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Clinic Address
                    </span>
                    <span className="mt-1 block leading-6 font-semibold text-slate-800">
                      B/331, Pramukh Arcade, nr. Reliance Cross Road, Kudasan,
                      Gandhinagar, Gujarat 382419
                    </span>
                    <span className="mt-2 inline-block text-sm font-semibold text-brand">
                      View directions →
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            {/* Hospital Details */}
            <Reveal
              className="rounded-3xl border border-white bg-white p-5 shadow-sm sm:p-7"
              delay={100}
            >
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Hospital Contact Details
              </h3>

              <div className="mt-5 space-y-5">
                {/* Hospital Phone */}
                <a
                  className="group flex items-start gap-4 rounded-xl"
                  href={`tel:${hospitalPhone}`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <ContactIcon name="phone" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Hospital Phone
                    </span>
                    <span className="mt-1 block font-semibold text-slate-800">
                      091621 00916
                    </span>
                  </span>
                </a>

                {/* Hospital Address */}
                <a
                  className="group flex items-start gap-4 rounded-xl"
                  href="https://maps.app.goo.gl/Y1LWmziCSZDebD8T6"
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <ContactIcon name="location" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Hospital Address
                    </span>
                    <span className="mt-1 block leading-6 font-semibold text-slate-800">
                      Sector 6/D, Plot 1283, opposite Zaverchand Meghani Circle,
                      Sector 6, Gandhinagar, Gujarat 382006
                    </span>
                    <span className="mt-2 inline-block text-sm font-semibold text-brand">
                      View directions →
                    </span>
                  </span>
                </a>

                {/* Email */}
                <a
                  className="group flex items-start gap-4 rounded-xl"
                  href={`mailto:${contactEmail}`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <ContactIcon name="email" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Email
                    </span>
                    <span className="mt-1 block break-all font-semibold text-slate-800">
                      {contactEmail}
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal
              as="div"
              className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              delay={100}
            >
              <iframe
                allowFullScreen
                className="block h-64 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.625405655952!2d72.6291725!3d23.183868099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b3683993211%3A0x667ede8934a98c97!2sDr.%20Nikhil%20Patel!5e0!3m2!1sen!2sin!4v1796216364696!5m2!1sen!2sin"
                title="Map showing Dr. Nikhil Patel in Gandhinagar"
              />
            </Reveal>
          </div>

          <Reveal
            as="div"
            className="rounded-3xl border border-white bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-8"
            delay={80}
          >
            <div className="mb-6">
              <h3 className="font-serif text-2xl font-bold text-slate-900">
                Send an enquiry
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Complete the form and we&apos;ll prepare an email to the
                hospital for you.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="text-sm font-semibold text-slate-700"
                    htmlFor="name"
                  >
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    autoComplete="name"
                    className={fieldClass("name")}
                    maxLength={80}
                    placeholder="Your full name"
                    type="text"
                    {...getFieldProps("name")}
                  />
                  <FieldError id="name-error" message={errors.name} />
                </div>

                <div>
                  <label
                    className="text-sm font-semibold text-slate-700"
                    htmlFor="email"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    autoComplete="email"
                    className={fieldClass("email")}
                    maxLength={254}
                    placeholder="you@example.com"
                    type="email"
                    {...getFieldProps("email")}
                  />
                  <FieldError id="email-error" message={errors.email} />
                </div>

                <div className="sm:col-span-2">
                  <label
                    className="text-sm font-semibold text-slate-700"
                    htmlFor="phone"
                  >
                    Phone number <span className="text-red-600">*</span>
                  </label>
                  <input
                    autoComplete="tel"
                    className={fieldClass("phone")}
                    inputMode="tel"
                    maxLength={24}
                    placeholder="+91 98765 43210"
                    type="tel"
                    {...getFieldProps("phone")}
                  />
                  <FieldError id="phone-error" message={errors.phone} />
                </div>

                <div className="sm:col-span-2">
                  <label
                    className="text-sm font-semibold text-slate-700"
                    htmlFor="message"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    className={`${fieldClass("message")} min-h-36 resize-y`}
                    maxLength={1200}
                    placeholder="How can we help?"
                    rows={5}
                    {...getFieldProps("message")}
                  />
                  <div className="mt-1.5 flex items-start justify-between gap-4">
                    <FieldError id="message-error" message={errors.message} />
                    <span className="ml-auto shrink-0 text-xs text-slate-400">
                      {values.message.length}/1200
                    </span>
                  </div>
                </div>
              </div>

              <Button
                className="mt-2 capitalize w-full sm:w-auto"
                type="submit"
              >
                Submit
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </Button>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                This form prepares an email; your message is sent only after
                you send it from your email app.
              </p>
            </form>
          </Reveal>
        </div>
      </div>

      {toast && (
        <div
          aria-atomic="true"
          aria-live={toast.type === "error" ? "assertive" : "polite"}
          className={`fixed right-4 bottom-4 z-[110] w-[min(92vw,28rem)] rounded-2xl border p-4 shadow-2xl sm:right-6 sm:bottom-6 ${
            toast.type === "error"
              ? "border-red-200 bg-white text-red-800"
              : "border-brand/20 bg-white text-slate-800"
          }`}
          role={toast.type === "error" ? "alert" : "status"}
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                toast.type === "error"
                  ? "bg-red-100 text-red-700"
                  : "bg-brand/10 text-brand"
              }`}
            >
              {toast.type === "error" ? "!" : "✓"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-6 font-medium">{toast.message}</p>
              {toast.actionHref && (
                <a
                  className="mt-2 inline-block text-sm font-bold text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  href={toast.actionHref}
                >
                  {toast.actionLabel}
                </a>
              )}
            </div>
            <button
              aria-label="Dismiss notification"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              onClick={() => setToast(null)}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
