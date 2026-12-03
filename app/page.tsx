"use client";

import { FormEvent, useEffect, useState } from "react";

const services = [
  { number: "01", title: "Domestic electrics", copy: "From new sockets to full rewires, we keep your home safe, comfortable and powered up.", icon: "⌂" },
  { number: "02", title: "Commercial work", copy: "Practical electrical solutions for shops, offices, landlords and growing businesses.", icon: "▥" },
  { number: "03", title: "EV charging", copy: "Future-proof your drive with a safe, tidy and fully-certified home charger installation.", icon: "ϟ" },
];

export default function Home() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const email = document.querySelector<HTMLInputElement>('input[name="email"]');
    if (email && !document.querySelector('input[name="address"]')) {
      email.closest("label")?.insertAdjacentHTML("afterend", '<label>Address<input name="address" required placeholder="Job address, town and postcode" /></label>');
    }
    const contactNote = document.querySelector('.contact-note');
    if (contactNote && !document.querySelector('.direct-contact')) {
      contactNote.insertAdjacentHTML("afterend", '<div class="contact-note direct-contact"><span class="contact-icon">✉</span><div><small>Message us directly at</small><a href="mailto:hello@leelectrical.co.uk">hello@leelectrical.co.uk</a></div></div>');
    }
  }, []);

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("Could not send your enquiry");
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please call us instead.");
    } finally {
      setLoading(false);
    }
  }

  const Logo = () => <span className="brand-word" aria-label="LE Electrical"><span>e</span><span className="brand-blue">l</span><span className="brand-blue">e</span><span>ctrical</span></span>;

  return (
    <main>
      <div className="contact-strip"><div className="shell contact-strip-inner"><span>Serving homeowners &amp; businesses across your area</span><div><a href="tel:01234567890">Call 01234 567 890</a><a href="mailto:hello@leelectrical.co.uk">hello@leelectrical.co.uk</a></div></div></div>
      <header className="nav shell">
        <a className="brand" href="#top" aria-label="LE Electrical home"><Logo /></a>
        <nav><a href="#services">Services</a><a href="#why-us">Why LE Electrical</a><a href="#quote">Get a quote</a></nav>
        <a className="nav-phone" href="#quote"><span>Free quote</span> Get in touch ↗</a>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> LOCAL ELECTRICIANS · BIG ON RELIABILITY</p>
          <h1>Powering homes.<br /><em>Building trust.</em></h1>
          <p className="hero-intro">Straightforward electrical work from a team that turns up, talks sense and leaves every job safer than we found it.</p>
          <div className="hero-actions"><a className="button button-blue" href="#quote">Get a free quote <span>↗</span></a><a className="text-link" href="tel:01234567890">Or call 01234 567 890 <span>→</span></a></div>
          <div className="hero-proof"><span className="stars">★★★★★</span><span><strong>5.0</strong> from local customers</span><span className="proof-divider" /></div>
        </div>
        <div className="hero-art" aria-label="Illustration of an electrician at work" role="img">
          <div className="sun-disc" /><div className="wire wire-one" /><div className="wire wire-two" /><div className="bolt">ϟ</div>
          <div className="electrician"><div className="helmet" /><div className="head" /><div className="body" /><div className="arm arm-left" /><div className="arm arm-right" /><div className="toolbox"><span>NL</span></div><div className="leg leg-left" /><div className="leg leg-right" /></div>
          <div className="art-label"><span className="label-dot" /> ON THE JOB <strong>◆</strong></div>
        </div>
      </section>

      <section className="ticker"><div className="ticker-track"><span>SAFE. TIDY. CERTIFIED.</span><b>✳</b><span>DOMESTIC &amp; COMMERCIAL</span><b>✳</b><span>HERE WHEN YOU NEED US</span><b>✳</b><span>SAFE. TIDY. CERTIFIED.</span></div></section>

      <section className="services shell" id="services">
        <div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>Good work.<br /><em>No sparks flying.</em></h2></div><p className="section-note">Whether it’s a quick fix or a full installation, you’ll get clear advice, honest pricing and a finish we’re proud to put our name to.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="card-top"><span className="service-icon">{service.icon}</span><span className="service-number">{service.number}</span></div><h3>{service.title}</h3><p>{service.copy}</p><a href="#quote" aria-label={`Get a quote for ${service.title}`}>Find out more <span>↗</span></a></article>)}</div>
      </section>

      <section className="trust-section" id="why-us"><div className="shell trust-layout"><div><p className="eyebrow light">THE LE ELECTRICAL PROMISE</p><h2>Reliable by<br /><em>design.</em></h2></div><div className="trust-points"><div><span>01</span><p><strong>We show up.</strong><br />Appointments kept. Updates given. No waiting around wondering.</p></div><div><span>02</span><p><strong>We make it clear.</strong><br />Straight answers and upfront quotes, without the confusing jargon.</p></div><div><span>03</span><p><strong>We do it properly.</strong><br />Fully certified work, finished neatly and built to last.</p></div></div></div></section>

      <section className="quote-section shell" id="quote"><div className="quote-intro"><p className="eyebrow">LET’S GET STARTED</p><h2>Tell us what<br /><em>you need.</em></h2><p>Send a few details and we’ll come back to you with a free, no-obligation quote. Usually within one working day.</p><div className="contact-note">
        <span className="contact-icon">ϟ</span><div><small>Prefer to talk?</small><a href="tel:01234567890">01234 567 890</a></div></div></div><div className="form-card">{sent ? <div className="success"><div className="success-icon">✓</div><h3>Thanks — it’s on its way.</h3><p>We’ve received your details and will be in touch shortly.</p><button className="button button-outline" onClick={() => setSent(false)}>Send another enquiry</button></div> : <form onSubmit={submitQuote}><div className="form-row"><label>Name<input name="name" required placeholder="Your name" /></label><label>Phone<input name="phone" required type="tel" placeholder="07..." /></label></div><label>Email<input name="email" required type="email" placeholder="you@example.com" /></label><label>What can we help with?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Domestic electrics</option><option>Commercial work</option><option>EV charging</option><option>Something else</option></select></label><label>Tell us a little more<textarea name="message" rows={3} placeholder="A quick description of the job..." /></label>{error && <p className="form-error">{error}</p>}<button className="button button-blue submit" disabled={loading}>{loading ? "Sending..." : "Request my free quote ↗"}</button><p className="privacy">No spam. No pressure. Just a proper conversation.</p></form>}</div></section>

      <footer className="footer"><div className="shell footer-inner"><a className="brand brand-light" href="#top"><Logo /></a><p>Electrical work done right.</p><div><a href="mailto:hello@leelectrical.co.uk">hello@leelectrical.co.uk</a><span> · </span><a href="tel:01234567890">01234 567 890</a></div></div></footer>
    </main>
  );
}
