"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  Mail,
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import {
  SITE_CONFIG,
  WEB3FORMS_ACCESS_KEY,
  buildWhatsAppLink,
} from "@/config/site";

export default function InquirySection() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [challenge, setChallenge] = useState("");
  const [contact, setContact] = useState("");
  const [highlighted, setHighlighted] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "fallback" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    function handleSelectChallenge(event: Event) {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setChallenge(customEvent.detail);
        setStatus("idle");
        setHighlighted(true);
        setTimeout(() => setHighlighted(false), 1800);
      }
    }

    window.addEventListener("ceoedge:select-challenge", handleSelectChallenge);
    return () => {
      window.removeEventListener(
        "ceoedge:select-challenge",
        handleSelectChallenge
      );
    };
  }, []);

  const isKeyConfigured =
    WEB3FORMS_ACCESS_KEY &&
    WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY";

  const compiledMessage = `Hi Tishan, my name is ${name || "[Name]"} from ${
    business || "[Business]"
  }. Biggest challenge: ${challenge || "[Not specified]"}. You can reach me at: ${
    contact || "[Contact]"
  }.`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !challenge.trim() || !contact.trim()) {
      setErrorMessage(
        "Please share your name, your main challenge, and an email or WhatsApp number so
