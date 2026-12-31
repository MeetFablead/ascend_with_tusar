import { useMemo, useState } from 'react';
import { Lock, Sparkles } from 'lucide-react';
import { ADD_ONS, WORKSHOP } from '../data/workshopData';
import tusarImg from '../assets/tusar-aura.jpg';

export default function CheckoutView({ onBack }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [errors, setErrors] = useState({});
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const unlockInput = (e) => {
    e.currentTarget.removeAttribute('readonly');
  };

  const total = useMemo(() => {
    const addOnSum = ADD_ONS.filter((item) => selectedAddOns.includes(item.id)).reduce(
      (sum, item) => sum + item.price,
      0
    );
    return WORKSHOP.price + addOnSum;
  }, [selectedAddOns]);

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) {
      next.phone = 'Please enter a valid 10-digit WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="checkout-shell">
        <div className="container checkout-container">
          <div className="success-card">
            <div className="success-icon" aria-hidden="true">
              <div className="icon-badge icon-badge-lg" style={{ margin: '0 auto' }}>
                <Sparkles size={26} strokeWidth={1.75} />
              </div>
            </div>
            <h1 className="section-heading">
              Seat Reserved, <em>{form.name.split(' ')[0]}</em>
            </h1>
            <p className="section-lead" style={{ marginBottom: '18px' }}>
              Your registration for <strong>{WORKSHOP.title}</strong> ({WORKSHOP.subtitle}) —{' '}
              <strong>₹{total}</strong> is recorded. Join the official WhatsApp batch group below
              for your Zoom link.
            </p>
            <a
              href={WORKSHOP.whatsappGroupUrl}
              target="_blank"
              rel="noreferrer"
              className="cta-button"
              style={{ textDecoration: 'none', marginBottom: '12px' }}
            >
              Join Official WhatsApp Group →
            </a>
            <p className="cta-subnote">
              Need help? Call or WhatsApp{' '}
              <a href={WORKSHOP.phoneHref} style={{ color: 'var(--gold-soft)' }}>
                {WORKSHOP.phoneDisplay}
              </a>
            </p>
            <button type="button" className="back-btn" onClick={onBack}>
              ← Return to Workshop Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-shell">
      <div className="container checkout-container">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Workshop
        </button>

        <form onSubmit={handleSubmit} noValidate autoComplete="off" className="checkout-layout">
          <div>
            <div className="checkout-summary-card">
              <h2 className="form-section-title">
                <span className="step-badge">1</span> Your details
              </h2>

              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="full-name">Full Name *</label>
                <input
                  id="full-name"
                  name="field_a1"
                  type="text"
                  readOnly
                  onFocus={unlockInput}
                  autoComplete="one-time-code"
                  data-lpignore="true"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>

              <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="whatsapp-phone">Phone (WhatsApp) *</label>
                <div className="phone-row">
                  <span className="phone-prefix">🇮🇳 +91</span>
                  <input
                    id="whatsapp-phone"
                    name="field_b2"
                    type="text"
                    inputMode="numeric"
                    readOnly
                    onFocus={unlockInput}
                    autoComplete="one-time-code"
                    data-lpignore="true"
                    placeholder="10-digit WhatsApp number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>

              <div className={`field ${errors.email ? 'has-error' : ''}`} style={{ marginBottom: 0 }}>
                <label htmlFor="email-input">Email *</label>
                <input
                  id="email-input"
                  name="field_c3"
                  type="text"
                  inputMode="email"
                  readOnly
                  onFocus={unlockInput}
                  autoComplete="one-time-code"
                  data-lpignore="true"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}
              </div>
            </div>

            <div style={{ margin: '20px 0 12px' }}>
              <h2 className="form-section-title" style={{ marginBottom: '4px' }}>
                <span className="step-badge">2</span> Optional add-ons
              </h2>
              <p className="cta-subnote" style={{ marginTop: 0 }}>
                Self-paced resources at a one-time bundle price. Tap to add — or skip.
              </p>
            </div>

            {ADD_ONS.map((addon) => {
              const isSelected = selectedAddOns.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`addon-card ${isSelected ? 'selected' : ''}`}
                >
                  {addon.badge && <span className="addon-badge">{addon.badge}</span>}
                  <input
                    type="checkbox"
                    className="addon-checkbox"
                    checked={isSelected}
                    onChange={() => toggleAddOn(addon.id)}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: '4px' }}>
                      {addon.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {addon.description}
                    </div>
                  </div>
                  <span className="addon-price">₹{addon.price}</span>
                </label>
              );
            })}
          </div>

          <div className="checkout-sidebar">
            <div className="checkout-summary-card">
              <div className="checkout-header-row">
                <img
                  src={tusarImg}
                  alt={WORKSHOP.mentorName}
                  className="checkout-avatar"
                />
                <div>
                  <div className="live-pill" style={{ marginBottom: '4px', padding: '3px 10px' }}>
                    <span className="live-dot" aria-hidden="true" />
                    <span>{WORKSHOP.platformLabel}</span>
                  </div>
                  <h1 style={{ margin: 0, fontSize: '1.15rem', fontFamily: 'var(--font-serif)' }}>
                    {WORKSHOP.title}
                  </h1>
                </div>
              </div>

              <div className="checkout-meta-grid">
                <div className="meta-cell">
                  <span>Format</span>
                  <strong>4 Days Live</strong>
                </div>
                <div className="meta-cell">
                  <span>Time</span>
                  <strong>8:30 PM IST</strong>
                </div>
                <div className="meta-cell">
                  <span>Fee</span>
                  <strong>₹{WORKSHOP.price}</strong>
                </div>
              </div>
            </div>

            <div className="checkout-summary-card" style={{ marginBottom: 0 }}>
              <h2 className="form-section-title">
                <span className="step-badge">3</span> Your order
              </h2>

              <div className="offer-row">
                <span>{WORKSHOP.title} (4-Day Live)</span>
                <strong>₹{WORKSHOP.price}</strong>
              </div>

              {ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map((addon) => (
                <div key={addon.id} className="offer-row">
                  <span>{addon.title}</span>
                  <strong>₹{addon.price}</strong>
                </div>
              ))}

              <div className="total-row">
                <span>Total</span>
                <span style={{ color: 'var(--gold-primary)' }}>₹{total}</span>
              </div>

              <button type="submit" className="cta-button" style={{ marginTop: '16px' }}>
                Register &amp; Pay ₹{total}
              </button>
              <p className="cta-subnote" style={{ textAlign: 'center', marginBottom: 0 }}>
                <Lock className="inline-icon" aria-hidden="true" /> Secure UPI, Card &amp; Netbanking • Instant WhatsApp confirmation
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
