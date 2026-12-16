import React, { useRef, useState } from "react";
import { Element } from "react-scroll";
import emailjs from "@emailjs/browser";
import { contactConfig, info, socialprofils } from "../../data/info";
import { theme } from "../../data/theme";
import { Button, StatusAlert } from "../ui/Primitives";
import TitleComponent from "../helper_components/title_component";

const SUBMIT_COOLDOWN_MS = 15_000;

const Contact = () => {
  const initialState = {
    email: "",
    name: "",
    message: "",
    website: "", // Honeypot field — stays empty for real humans
    loading: false,
    show: false,
    alertmessage: "",
    variant: "success",
  };

  const [formData, setFormdata] = useState(initialState);
  const lastSubmitRef = useRef(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.loading) return;

    // Silent honeypot check against automated spam bots
    if (formData.website.trim() !== "") {
      setFormdata({
        ...initialState,
        show: true,
        variant: "success",
        alertmessage: "Thank you for your message.",
      });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      setFormdata((prev) => ({
        ...prev,
        show: true,
        variant: "warning",
        alertmessage: "Please wait a few seconds before sending another message.",
      }));
      return;
    }

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.REACT_APP_SERVICE_ID;
    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || import.meta.env.REACT_APP_TEMPLATE_ID;
    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || import.meta.env.REACT_APP_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormdata((prev) => ({
        ...prev,
        show: true,
        variant: "warning",
        alertmessage: `EmailJS keys are not configured in .env yet. You can email me directly at ${socialprofils.mail}.`,
      }));
      return;
    }

    lastSubmitRef.current = now;
    setFormdata((prev) => ({
      ...prev,
      loading: true,
      show: false,
      alertmessage: "",
    }));

    const templateParams = {
      title: "Message from portfolio",
      name: formData.name.trim().slice(0, 120),
      email: formData.email.trim().slice(0, 160),
      message: formData.message.trim().slice(0, 2000),
      time: new Date().toLocaleString(),
    };

    emailjs
      .send(serviceId, templateId, templateParams, { publicKey })
      .then(() => {
        setFormdata({
          ...initialState,
          show: true,
          variant: "success",
          alertmessage:
            "Message sent! Thanks for reaching out — I'll get back to you soon.",
        });
      })
      .catch((error) => {
        setFormdata((prev) => ({
          ...prev,
          loading: false,
          show: true,
          variant: "danger",
          alertmessage: `Could not send via EmailJS (${
            error?.text || "check .env keys"
          }). You can email me directly at ${socialprofils.mail}.`,
        }));
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Element
      name="contact"
      id="contact"
      className="relative overflow-hidden border-t-[3px] border-border bg-surface-muted/40 pb-24 pt-20 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary opacity-95 sm:h-72 sm:w-72"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <TitleComponent
              number="04"
              title="THANKS."
              subtitle="Have a role, a product idea, or just want to connect?"
            />

            <p className="mt-6 text-sm leading-relaxed text-text-muted sm:text-base">
              {contactConfig.description}
            </p>

            <div className="mt-8 space-y-3 border-[3px] border-border bg-surface p-5 shadow-editorial-sm">
              <div>
                <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${socialprofils.mail}`}
                  className="break-all font-mono text-sm font-bold text-text underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                >
                  {socialprofils.mail}
                </a>
              </div>

              <div className="border-t border-border-subtle pt-3">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                  PHONE
                </span>
                <span className="font-mono text-sm font-bold text-text">
                  {contactConfig.YOUR_FONE}
                </span>
              </div>

              <div className="border-t border-border-subtle pt-3">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                  RESUME
                </span>
                <a
                  href={info.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-bold text-text underline decoration-border decoration-2 underline-offset-4 hover:text-primary"
                >
                  Download PDF ↗
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-[3px] border-border bg-surface p-6 shadow-editorial sm:p-10">
              <div className="border-b-[2px] border-border pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  DISPATCH A NOTE
                </span>
                <h3 className="mt-1 font-display text-2xl uppercase text-text">
                  START A CONVERSATION
                </h3>
              </div>

              {formData.show && (
                <div className="mt-6">
                  <StatusAlert
                    variant={formData.variant}
                    message={formData.alertmessage}
                    onClose={() =>
                      setFormdata((prev) => ({ ...prev, show: false }))
                    }
                  />
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Hidden Honeypot Anti-Bot Field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-text"
                    >
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <input
                      className={theme.inputFields.primary}
                      id="name"
                      name="name"
                      maxLength={120}
                      autoComplete="name"
                      placeholder="Ada Lovelace"
                      value={formData.name}
                      type="text"
                      required
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-text"
                    >
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      className={theme.inputFields.primary}
                      id="email"
                      name="email"
                      maxLength={160}
                      autoComplete="email"
                      placeholder="you@domain.com"
                      type="email"
                      value={formData.email}
                      required
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-text"
                  >
                    Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    className={`resize-none ${theme.inputFields.primary}`}
                    id="message"
                    name="message"
                    maxLength={2000}
                    placeholder="Tell me about the project, role, or idea..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="pt-2">
                  <Button
                    variant="accent"
                    type="submit"
                    disabled={formData.loading}
                    className="w-full disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formData.loading ? "Sending..." : "Send Dispatch →"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t-[2.5px] border-border pt-6 text-center font-mono text-xs text-text-muted sm:flex-row sm:text-left">
          <span>
            © {new Date().getFullYear()} {info.name.toUpperCase()} — ALL RIGHTS RESERVED
          </span>
          <span className="uppercase tracking-widest">
            CRAFTED WITH VITE, REACT & PO RED
          </span>
        </footer>
      </div>
    </Element>
  );
};

export default Contact;
