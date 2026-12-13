import emailjs from "@emailjs/browser";
import { SITE_CONFIG } from "../data/portfolioData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PLACEHOLDER_VALUES = new Set([
  "your_service_id",
  "your_template_id",
  "your_public_key",
  "service_id",
  "template_id",
  "public_key",
]);

const cleanValue = (value) => (typeof value === "string" ? value.trim() : "");

const isConfiguredValue = (value) => {
  const cleaned = cleanValue(value);
  return cleaned.length > 0 && !PLACEHOLDER_VALUES.has(cleaned.toLowerCase());
};

export function getEmailJsConfig() {
  const serviceId = cleanValue(import.meta.env.VITE_EMAILJS_SERVICE_ID);
  const templateId = cleanValue(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  const publicKey = cleanValue(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  return {
    serviceId,
    templateId,
    publicKey,
    isConfigured:
      isConfiguredValue(serviceId) &&
      isConfiguredValue(templateId) &&
      isConfiguredValue(publicKey),
  };
}

export function validateContactForm(fields) {
  const name = cleanValue(fields.name);
  const email = cleanValue(fields.email);
  const subject = cleanValue(fields.subject);
  const message = cleanValue(fields.message);

  const errors = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 160) {
    errors.email = "Email address is too long.";
  }

  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (subject.length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2,000 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export function buildMailtoUrl({ name, email, subject, message }) {
  const recipient = SITE_CONFIG.contactEmail || "";
  const encodedSubject = encodeURIComponent(subject || "Creative Portfolio Inquiry");
  const encodedBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
  );

  return `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
}

export async function sendContactMessage(sanitizedFields) {
  const config = getEmailJsConfig();

  if (!config.isConfigured) {
    return {
      mode: "mailto",
      mailtoUrl: buildMailtoUrl(sanitizedFields),
    };
  }

  const templateParams = {
    from_name: sanitizedFields.name,
    from_email: sanitizedFields.email,
    reply_to: sanitizedFields.email,
    subject: sanitizedFields.subject,
    message: sanitizedFields.message,
  };

  await emailjs.send(config.serviceId, config.templateId, templateParams, {
    publicKey: config.publicKey,
  });

  return {
    mode: "emailjs",
  };
}

