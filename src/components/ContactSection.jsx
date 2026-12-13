import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Code2,
  Users,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "../data/portfolioData";
import {
  buildMailtoUrl,
  getEmailJsConfig,
  sendContactMessage,
  validateContactForm,
} from "../services/contactService";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const renderSocialIcon = (type) => {
  if (type === "github") return <Code2 size={20} />;
  if (type === "linkedin") return <Users size={20} />;
  return <ExternalLink size={20} />;
};

const ContactSection = forwardRef(function ContactSection({ reveal }, ref) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [fallbackMailto, setFallbackMailto] = useState("");

  const submittingRef = useRef(false);
  const lastSubmittedSignatureRef = useRef("");
  const nameInputRef = useRef(null);
  const emailJsConfig = getEmailJsConfig();

  useImperativeHandle(ref, () => ({
    prefillSubject(subjectText) {
      if (!subjectText) return;

      setFormData((prev) => ({
        ...prev,
        subject: subjectText,
      }));
      setErrors((prev) => {
        if (!prev.subject) return prev;
        const next = { ...prev };
        delete next.subject;
        return next;
      });
      setStatus(null);
      lastSubmittedSignatureRef.current = "";

      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    },
  }));

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status) {
      setStatus(null);
    }

    lastSubmittedSignatureRef.current = "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current || isSubmitting) {
      return;
    }

    const { isValid, errors: validationErrors, sanitized } =
      validateContactForm(formData);

    if (!isValid) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    const signature = JSON.stringify(sanitized);
    if (lastSubmittedSignatureRef.current === signature) {
      setStatus({
        type: "info",
        message:
          "This inquiry was already submitted. Update your message if you would like to send another note.",
      });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setErrors({});
    setStatus(null);

    try {
      const result = await sendContactMessage(sanitized);

      if (result.mode === "mailto") {
        setFallbackMailto(result.mailtoUrl);
        lastSubmittedSignatureRef.current = signature;
        setStatus({
          type: "info",
          message:
            "Email service is not configured yet, so your default email app has been prepared with this message.",
        });
        window.location.href = result.mailtoUrl;
        return;
      }

      lastSubmittedSignatureRef.current = signature;
      setFallbackMailto("");
      setFormData(INITIAL_FORM);
      setStatus({
        type: "success",
        message:
          "Thank you! Your message has been sent successfully. Expect a reply soon.",
      });
    } catch {
      const mailtoUrl = buildMailtoUrl(sanitized);
      setFallbackMailto(mailtoUrl);
      setStatus({
        type: "error",
        message:
          "Unable to send via EmailJS right now. Please try again or use your email client below.",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact section" id="contact">
      <motion.div
        className="section-heading"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <p className="eyebrow">05 — GET IN TOUCH</p>
        <h2>
          Have an idea? Let&apos;s <span>talk.</span>
        </h2>
      </motion.div>

      <div className="contact-grid">
        <motion.div
          className="contact-info"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3>Let&apos;s create something meaningful together.</h3>

          <p>
            Have a project in mind, collaboration inquiry, or question about the
            work featured here? Send a message using the form.
          </p>

          {SITE_CONFIG.contactEmail ? (
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="email-link">
              <Mail size={20} /> {SITE_CONFIG.contactEmail}
            </a>
          ) : (
            <div className="contact-note">
              <Mail size={18} />
              <span>
                {emailJsConfig.isConfigured
                  ? "Messages are delivered directly via the contact form."
                  : "Submit the form to prepare your inquiry in your mail client."}
              </span>
            </div>
          )}

          {SITE_CONFIG.socialLinks.length > 0 && (
            <div className="contact-socials">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {renderSocialIcon(social.type)}
                </a>
              ))}
            </div>
          )}
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="form-field">
            <label htmlFor="name">YOUR NAME</label>
            <input
              ref={nameInputRef}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              required
            />
            {errors.name && (
              <span id="name-error" className="field-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              required
            />
            {errors.email && (
              <span id="email-error" className="field-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="subject">SUBJECT</label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Project inquiry or collaboration"
              value={formData.subject}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "subject-error" : undefined}
              required
            />
            {errors.subject && (
              <span id="subject-error" className="field-error" role="alert">
                {errors.subject}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="message">YOUR MESSAGE</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell us about your project, goals, or timeline..."
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              required
            />
            {errors.message && (
              <span id="message-error" className="field-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                Sending... <Loader2 size={17} className="spin-icon" />
              </>
            ) : (
              <>
                Send Message <Send size={17} />
              </>
            )}
          </button>

          {status && (
            <div
              className={`form-status form-status--${status.type}`}
              role={status.type === "error" ? "alert" : "status"}
            >
              {status.type === "success" ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <div className="form-status-content">
                <p>{status.message}</p>
                {fallbackMailto && (
                  <a href={fallbackMailto} className="fallback-mailto-link">
                    Open Email Client <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
});

export default ContactSection;
