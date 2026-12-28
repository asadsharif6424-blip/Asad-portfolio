
import { useState } from "react";
import "./ContactWidget.css";

export default function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    {
      icon: "☎",
      title: "Call Us",
      subtitle: "+92 314 6424378",
      link: "tel:+923146424378",
      type: "call",
    },
    {
      icon: "✉",
      title: "Email",
      subtitle: "asadsharif6424@gmail.com",
      link: "mailto:asadsharif6424@gmail.com",
      type: "email",
    },
    {
      icon: "◉",
      title: "WhatsApp",
      subtitle: "Chat on WhatsApp",
      link: "https://wa.me/923146424378",
      type: "whatsapp",
    },
    {
      icon: "▦",
      title: "Book a Call",
      subtitle: "Schedule a meeting",
      link: "https://calendly.com/",
      type: "calendar",
    },
  ];

  return (
    <div className="contact-widget">
      <div className={`contact-panel ${isOpen ? "open" : ""}`}>
        <div className="contact-panel-inner">
          <p className="contact-panel-heading">GET IN TOUCH</p>

          <div className="contact-options">
            {contacts.map((contact) => (
              <a
                href={contact.link}
                key={contact.type}
                className="contact-option"
                target={contact.type === "whatsapp" || contact.type === "calendar" ? "_blank" : undefined}
                rel="noreferrer"
              >
                <div className={`contact-option-icon ${contact.type}`}>
                  {contact.icon}
                </div>

                <div className="contact-option-text">
                  <h3>{contact.title}</h3>
                  <p>{contact.subtitle}</p>
                </div>

                <span className="contact-option-arrow">›</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <button
        className={`contact-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close contact panel" : "Open contact panel"}
      >
        {isOpen ? "×" : "↗"}
      </button>
    </div>
  );
}
