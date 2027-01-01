"use client";
import DynamicLogo from "./dynamic-logo";
import Link from "next/link";
import { useEffect, useState } from "react";
import AppearanceControls from "./appearance-controls";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

export default function ContactPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("rf-theme");
    const pref = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    setTheme(saved === "light" || saved === "dark" ? saved : pref);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("rf-theme", theme);
  }, [theme]);
  return (
    <main className="contact-page">
      <header className="header">
        <Link href="/" className="brand" aria-label="RovaForge home">
          <DynamicLogo className="wordmark-light-container" src="/images/rovaforge-wordmark.png" maskSrc="/images/rovaforge-wordmark-accent-mask.png" alt="RovaForge" width={300} height={100} priority />
          <DynamicLogo className="wordmark-dark-container" src="/images/rovaforge-wordmark-dark.png" maskSrc="/images/rovaforge-wordmark-dark-accent-mask.png" alt="" width={300} height={100} priority />
        </Link>
        <nav className={open ? "nav nav-open" : "nav"}>
          <Link href="/#capabilities" onClick={() => setOpen(false)}>
            Capabilities
          </Link>
          <Link href="/#approach" onClick={() => setOpen(false)}>
            Approach
          </Link>
          <Link href="/#company" onClick={() => setOpen(false)}>
            Company
          </Link>
          <Link
            className="nav-cta"
            href="/contact/"
            onClick={() => setOpen(false)}
          >
            Contact us <ArrowUpRight size={15} />
          </Link>
        </nav>
        <div className="header-tools">
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="icon-btn mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="contact-hero">
        <div className="grid-bg" />
        <div className="contact-ambient" />
        <div className="contact-hero-inner">
          <div className="kicker">
            <span className="kicker-mark" /> ROVAFORGE / CONTACT
          </div>
          <h1>
            LET&apos;S BUILD
            <br />
            <em>WHAT&apos;S NEXT.</em>
          </h1>
          <p>
            Have a project, technical challenge or an idea you would like to
            explore? We would be glad to hear from you.
          </p>
          <a href="#contact-details" className="contact-scroll">
            GET IN TOUCH <span />
          </a>
        </div>
        <div className="contact-hero-emblem">
          <DynamicLogo className="logo-dark-container" src="/images/arf-dark.png" maskSrc="/images/arf-dark-accent-mask.png" alt="RovaForge ARF emblem" width={500} height={500} />
          <DynamicLogo className="logo-light-container" src="/images/arf-light.png" maskSrc="/images/arf-light-accent-mask.png" alt="RovaForge ARF emblem" width={500} height={500} />
        </div>
      </section>

      <section className="contact-details section" id="contact-details">
        <div className="contact-details-heading">
          <div className="kicker">01 / REACH OUR TEAM</div>
          <h2>
            START A<br />
            <em>CONVERSATION.</em>
          </h2>
          <p>
            Choose the contact method that works best for you. We look forward
            to hearing about your requirements.
          </p>
        </div>
        <div className="contact-methods" id="schedule">
          <a className="contact-method" href="mailto:rovaforge@gmail.com">
            <span className="contact-method-icon">
              <Mail size={23} />
            </span>
            <span className="contact-method-label">EMAIL US</span>
            <strong>rovaforge@gmail.com</strong>
            <span className="contact-method-action">
              Send an email <ArrowUpRight size={17} />
            </span>
          </a>
          <a className="contact-method" href="/schedule/">
            <span className="contact-method-icon"><CalendarDays size={23} /></span>
            <span className="contact-method-label">SCHEDULE A CALL</span>
            <strong>30-minute introduction</strong>
            <span className="contact-method-action">Choose a meeting time <ArrowUpRight size={17} /></span>
          </a>
          <a className="contact-method" href="tel:+94726934516">
            <span className="contact-method-icon">
              <Phone size={23} />
            </span>
            <span className="contact-method-label">CALL US</span>
            <strong>+94 72 693 4516</strong>
            <span className="contact-method-action">
              Call RovaForge <ArrowUpRight size={17} />
            </span>
          </a>
        </div>
      </section>

      <section className="contact-note">
        <div className="contact-note-mark">
          <MapPin size={23} />
        </div>
        <div>
          <div className="kicker">ROVAFORGE (PRIVATE) LIMITED</div>
          <h2>
            ENGINEERING
            <br />
            <em>WHAT COMES NEXT.</em>
          </h2>
          <p>
            Open to conversations about technology, engineering and development
            opportunities.
          </p>
        </div>
      </section>

      <footer className="footer">
        <Link href="/" aria-label="RovaForge home">
          <DynamicLogo className="wordmark-light-container" src="/images/rovaforge-wordmark.png" maskSrc="/images/rovaforge-wordmark-accent-mask.png" alt="RovaForge" width={220} height={74} />
          <DynamicLogo className="wordmark-dark-container" src="/images/rovaforge-wordmark-dark.png" maskSrc="/images/rovaforge-wordmark-dark-accent-mask.png" alt="" width={220} height={74} />
        </Link>
        <span>
          © {new Date().getFullYear()} RovaForge (Private) Limited. All rights
          reserved.
        </span>
        <Link href="/">BACK TO HOME ↑</Link>
      </footer>
      <AppearanceControls />
    </main>
  );
}
