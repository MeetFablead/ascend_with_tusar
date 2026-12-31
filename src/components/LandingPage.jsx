import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Brain,
  Check,
  Clock,
  CreditCard,
  Handshake,
  HeartPulse,
  Leaf,
  Magnet,
  MessageCircle,
  MoonStar,
  Sparkles,
  Sprout,
  Sun,
  TrendingUp,
  Trophy,
  Video,
  Wind,
} from 'lucide-react';
import {
  AFTER_REGISTER_STEPS,
  FAQS,
  FOUR_DAY_ARC,
  LIFE_PILLARS,
  METHOD_STEPS,
  PAIN_POINTS,
  STORY_BRIDGE,
  TAKEAWAYS,
  TESTIMONIALS,
  WORKSHOP,
} from '../data/workshopData';
import CountdownTimer from './CountdownTimer';
import Reveal from './Reveal';
import SacredEmblem from './SacredEmblem';
import ScrollProgress from './ScrollProgress';
import Faq05 from './ui/faq-05';
import tusarImg from '../assets/tusar-aura.jpg';

const ICON_MAP = {
  magnet: Magnet,
  leaf: Leaf,
  moon: MoonStar,
  wind: Wind,
  sparkles: Sparkles,
  brain: Brain,
  creditCard: CreditCard,
  badgeCheck: BadgeCheck,
  messageCircle: MessageCircle,
  video: Video,
  heartPulse: HeartPulse,
  trendingUp: TrendingUp,
  sun: Sun,
  handshake: Handshake,
  trophy: Trophy,
};

function PremiumIcon({ name, size = 20 }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}

const FAQ_ITEMS = FAQS.map((item, idx) => ({
  id: `item-${idx + 1}`,
  q: item.question,
  a: item.answer,
}));

export default function LandingPage({ onReserveClick }) {
  const [showStickyBar, setShowStickyBar] = useState(false);
  const heroCtaRef = useRef(null);
  const finalCtaRef = useRef(null);

  useEffect(() => {
    const heroEl = heroCtaRef.current;
    const finalEl = finalCtaRef.current;
    if (!heroEl || !finalEl || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    let heroVisible = true;
    let finalVisible = false;

    const updateVisibility = () => {
      setShowStickyBar(!heroVisible && !finalVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroEl) heroVisible = entry.isIntersecting;
          if (entry.target === finalEl) finalVisible = entry.isIntersecting;
        });
        updateVisibility();
      },
      { threshold: 0.1 }
    );

    observer.observe(heroEl);
    observer.observe(finalEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell">
      <ScrollProgress />

      {/* DESKTOP NAVBAR */}
      <nav className="desktop-nav" aria-label="Primary navigation">
        <div className="desktop-nav-inner">
          <a href="#top" className="nav-brand">
            <SacredEmblem size={30} />
            <span>{WORKSHOP.brandName}</span>
          </a>
          <div className="nav-links">
            <a href="#method-heading">Method</a>
            <a href="#takeaway-heading">Inside</a>
            <a href="#mentor-heading">Mentor</a>
            <a href="#reviews-heading">Reviews</a>
            <a href="#faq-heading">FAQ</a>
          </div>
          <button type="button" className="nav-cta" onClick={onReserveClick}>
            Reserve ₹{WORKSHOP.price} Seat →
          </button>
        </div>
      </nav>

      <main id="top" className="container">
        {/* HERO */}
        <header className="hero">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-anim-1">
                <p className="brand-eyebrow">{WORKSHOP.brandName}</p>
                <div className="live-pill">
                  <span className="live-dot" aria-hidden="true" />
                  <span>{WORKSHOP.scheduleLabel}</span>
                </div>
              </div>

              <div className="hero-anim-2">
                <h1 className="hero-title">
                  Awaken <em>Ilmu Gendam</em> &amp; Ancient Magnetism
                </h1>
                <p className="hero-subtitle">
                  Join {WORKSHOP.mentorTitle} {WORKSHOP.mentorName} for a {WORKSHOP.subtitle} to
                  build inner stillness, commanding presence, and subconscious clarity.
                </p>

                <div className="hero-badges">
                  <span className="info-chip">
                    <Clock className="chip-icon" aria-hidden="true" />
                    {WORKSHOP.durationLabel}
                  </span>
                  <span className="info-chip">
                    <Video className="chip-icon" aria-hidden="true" />
                    {WORKSHOP.platformLabel}
                  </span>
                  <span className="info-chip">
                    <Sprout className="chip-icon" aria-hidden="true" />
                    {WORKSHOP.levelLabel}
                  </span>
                </div>
              </div>

              <div ref={heroCtaRef} className="hero-cta-wrap hero-anim-3">
                <button type="button" className="cta-button" onClick={onReserveClick}>
                  Reserve My Seat — ₹{WORKSHOP.price}
                </button>
                <p className="cta-subnote">
                  Takes 60 seconds • Instant WhatsApp &amp; Zoom access
                </p>
                <CountdownTimer variant="inline" />
              </div>
            </div>

            <div className="hero-media hero-anim-media">
              <img
                src={tusarImg}
                alt={`${WORKSHOP.mentorName} — ${WORKSHOP.mentorTitle}`}
                className="hero-avatar"
              />
              <div className="hero-desktop-card">
                <img
                  src={tusarImg}
                  alt={`${WORKSHOP.mentorName} — ${WORKSHOP.mentorTitle}`}
                  className="hero-desktop-img"
                />
                <div className="hero-desktop-caption">
                  <div>
                    <strong>{WORKSHOP.mentorName}</strong>
                    <span>{WORKSHOP.mentorTitle}</span>
                  </div>
                  <span className="info-chip" style={{ margin: 0 }}>
                    4-Day Live Zoom
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 5 LIFE PILLARS STRIP */}
        <section className="pillars-strip" aria-label="Core life pillars">
          <div className="pillars-grid">
            {LIFE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={idx * 60}>
                <div className="pillar-tile">
                  <div className="icon-badge icon-badge-center" style={{ marginBottom: '8px' }}>
                    <PremiumIcon name={pillar.iconName} size={20} />
                  </div>
                  <span className="pillar-label">{pillar.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROBLEM */}
        <section className="section" aria-labelledby="problem-heading">
          <Reveal>
            <p className="section-kicker">Sound Familiar?</p>
            <h2 id="problem-heading" className="section-heading">
              When your inner energy is scattered, <em>everything</em> feels harder
            </h2>
          </Reveal>

          <div className="grid-3">
            {PAIN_POINTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 100}>
                <article className="card" style={{ height: '100%' }}>
                  <div className="icon-badge">
                    <PremiumIcon name={item.iconName} size={20} />
                  </div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <p className="bridge-quote">
              Three challenges. One root: <span>your inner alignment.</span>
            </p>
          </Reveal>
        </section>

        {/* STORYTELLING BRIDGE */}
        <section className="section" aria-labelledby="story-heading">
          <Reveal>
            <div className="story-split-card">
              <div className="story-split-left">
                <p className="section-kicker">
                  {STORY_BRIDGE.kicker}
                </p>
                <h2 id="story-heading" className="section-heading">
                  {STORY_BRIDGE.headingStart}
                  <em>{STORY_BRIDGE.headingAccent}</em>
                </h2>
                <div className="story-paragraphs">
                  {STORY_BRIDGE.paragraphs.map((para) => (
                    <p key={para} style={{ margin: 0 }}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="story-compare-box">
                <div className="compare-block compare-old">
                  <span className="compare-label">Without Alignment</span>
                  <ul>
                    <li>Forcing confidence with rehearsed words</li>
                    <li>Mental exhaustion &amp; scattered focus</li>
                    <li>Old stress patterns returning under pressure</li>
                  </ul>
                </div>
                <div className="compare-block compare-new">
                  <span className="compare-label compare-label-gold">
                    With Ilmu Gendam &amp; Magnetism
                  </span>
                  <ul>
                    <li>Calm, grounded presence before you speak</li>
                    <li>Steady nervous system &amp; sharp awareness</li>
                    <li>Natural magnetism people instinctively trust</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* METHOD */}
        <section className="section" aria-labelledby="method-heading">
          <Reveal>
            <p className="section-kicker">The Ascend Method</p>
            <h2 id="method-heading" className="section-heading">
              Ancient practice, in <em>3 guided pillars</em>
            </h2>
            <p className="section-lead">
              Rooted in Ilmu Gendam, breath mastery, and modern mind reprogramming—taught
              step by step so anyone can practise safely.
            </p>
          </Reveal>

          <div className="grid-3">
            {METHOD_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 110}>
                <article className="card method-card" style={{ height: '100%' }}>
                  <span className="method-num" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="icon-badge">
                    <PremiumIcon name={step.iconName} size={20} />
                  </div>
                  <h3 className="card-title">{step.title}</h3>
                  <p className="card-text">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* INSIDE THE WORKSHOP */}
        <section className="section" aria-labelledby="takeaway-heading">
          <Reveal>
            <p className="section-kicker">Your 4-Day Journey</p>
            <h2 id="takeaway-heading" className="section-heading">
              How the transformation <em>unfolds</em>
            </h2>
            <p className="section-lead">
              Each evening at 8:30 PM IST builds on the last—moving from mental
              quiet to grounded magnetic presence.
            </p>
          </Reveal>

          <div className="arc-grid">
            {FOUR_DAY_ARC.map((item, idx) => (
              <Reveal key={item.day} delay={idx * 90}>
                <article className="arc-card" style={{ height: '100%' }}>
                  <span className="arc-day">{item.day}</span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="workshop-split">
            <div className="stack">
              {TAKEAWAYS.map((text, idx) => (
                <Reveal key={text} delay={idx * 65}>
                  <div className="takeaway-item">
                    <span className="check-circle" aria-hidden="true">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    <span>{text}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal variant="scale" delay={140}>
              <div className="offer-box">
                <p className="offer-box-title">Your workshop pass includes</p>
              <div className="offer-row">
                <span>4-Day Live Zoom Training</span>
                <Check size={15} className="offer-check" aria-hidden="true" />
              </div>
              <div className="offer-row">
                <span>Guided Energy &amp; Breath Practice</span>
                <Check size={15} className="offer-check" aria-hidden="true" />
              </div>
              <div className="offer-row">
                <span>Live Q&amp;A with {WORKSHOP.mentorName}</span>
                <Check size={15} className="offer-check" aria-hidden="true" />
              </div>

                <div className="offer-price-wrap">
                  <span className="offer-strike">₹{WORKSHOP.originalPrice}</span>
                  <span className="offer-price">₹{WORKSHOP.price}</span>
                </div>

                <button type="button" className="cta-button" onClick={onReserveClick}>
                  Yes, Reserve My ₹{WORKSHOP.price} Seat →
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* MENTOR */}
        <section className="section" aria-labelledby="mentor-heading">
          <Reveal>
            <p className="section-kicker">Your Mentor</p>
          </Reveal>
          <Reveal variant="scale" delay={80}>
            <div className="mentor-card">
              <img
                src={tusarImg}
                alt={`${WORKSHOP.mentorName} — ${WORKSHOP.mentorTitle}`}
                className="mentor-portrait"
              />
              <div>
                <h2 id="mentor-heading" className="section-heading">
                  {WORKSHOP.mentorTitle} <em>{WORKSHOP.mentorName}</em>
                </h2>
                <blockquote className="mentor-quote">
                  {WORKSHOP.mentorQuote}
                </blockquote>
                <div className="stack" style={{ gap: '10px' }}>
                  {WORKSHOP.mentorStory.map((para) => (
                    <p key={para} className="card-text">
                      {para}
                    </p>
                  ))}
                </div>
                <div className="mentor-stats">
                  <div className="mentor-stat">
                    <strong>1,800+</strong>
                    <span>Community</span>
                  </div>
                  <div className="mentor-stat">
                    <strong>4 Days</strong>
                    <span>Live Zoom</span>
                  </div>
                  <div className="mentor-stat">
                    <strong>5 Arts</strong>
                    <span>Integrated</span>
                  </div>
                </div>
                <div className="mentor-tags">
                  <span className="mentor-tag">Ilmu Gendam</span>
                  <span className="mentor-tag">Ancient Magnetism</span>
                  <span className="mentor-tag">Mind Reprogramming</span>
                  <span className="mentor-tag">Non-Verbal Hypnosis</span>
                  <span className="mentor-tag">Angel Healing</span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* TESTIMONIALS */}
        <section className="section" aria-labelledby="reviews-heading">
          <Reveal>
            <p className="section-kicker">Student Experiences</p>
            <h2 id="reviews-heading" className="section-heading">
              What participants <em>experience</em>
            </h2>
          </Reveal>

          <div className="grid-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 100}>
                <article className="testimonial-card" style={{ height: '100%' }}>
                  <div className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p className="quote-text">“{item.quote}”</p>
                  <div className="quote-author">{item.name}</div>
                  <div className="quote-role">{item.role}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* AFTER REGISTER */}
        <section className="section" aria-labelledby="after-heading">
          <Reveal>
            <p className="section-kicker">Simple &amp; Instant</p>
            <h2 id="after-heading" className="section-heading">
              After you register
            </h2>
          </Reveal>

          <div className="grid-2">
            {AFTER_REGISTER_STEPS.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 80}>
                <div className="step-tile" style={{ height: '100%' }}>
                  <div className="icon-badge icon-badge-center">
                    <PremiumIcon name={step.iconName} size={20} />
                  </div>
                  <h3 className="step-tile-title">{step.title}</h3>
                  <p className="step-tile-sub">{step.subtitle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <Reveal>
          <Faq05 faqs={FAQ_ITEMS} />
        </Reveal>

        {/* FINAL CTA */}
        <section className="section" ref={finalCtaRef} aria-labelledby="final-heading">
          <Reveal variant="scale">
            <div className="final-banner">
              <div className="final-banner-copy">
                <p className="section-kicker">
                  Limited Live Batch Seats
                </p>
                <h2
                  id="final-heading"
                  className="section-heading"
                  style={{ marginBottom: '8px' }}
                >
                  Your seat is <em>waiting</em>
                </h2>
                <p className="card-text" style={{ maxWidth: '460px' }}>
                  Join {WORKSHOP.mentorName} for the {WORKSHOP.subtitle} ({WORKSHOP.title}) and
                  lock in your entry pass for just <strong>₹{WORKSHOP.price}</strong>.
                </p>
              </div>
              <div className="final-banner-action">
                <CountdownTimer variant="boxes" />
                <button
                  type="button"
                  className="cta-button"
                  onClick={onReserveClick}
                >
                  Reserve My Seat Now — ₹{WORKSHOP.price}
                </button>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <strong>{WORKSHOP.brandName}</strong> • {WORKSHOP.tagline}
          <div className="footer-links">
            <a href={WORKSHOP.phoneHref}>{WORKSHOP.phoneDisplay}</a>
            <a href={WORKSHOP.whatsappGroupUrl} target="_blank" rel="noreferrer">
              WhatsApp Community
            </a>
            <a href={WORKSHOP.instagramUrl} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={WORKSHOP.facebookUrl} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
          <p style={{ margin: 0 }}>
            No physical product is shipped. Workshop access is delivered digitally via WhatsApp &amp; Email.
          </p>
        </footer>
      </main>

      {showStickyBar && (
        <div className="sticky-bar">
          <div className="sticky-inner">
            <div className="sticky-meta">
              <strong>{WORKSHOP.subtitle}</strong>
              <span>{WORKSHOP.platformLabel} • 8:30 PM IST</span>
            </div>
            <button type="button" className="sticky-btn" onClick={onReserveClick}>
              Reserve ₹{WORKSHOP.price} Seat →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
