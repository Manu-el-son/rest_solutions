import React, { useState } from 'react';
import { contact as c } from '../content/site.js';
import { Page } from './ui.jsx';

const ICONS = {
  Email: 'M3 6h18v12H3z M3 7l9 6 9-6',
  Call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
  WhatsApp: 'M4 20l1.4-4A8 8 0 1 1 8 18.6z',
  'Products line': 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
  'Head office': 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: c.form.topics[0], message: '', consent: false });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  // No backend: compose an email in the visitor's mail app with the details filled in.
  const submit = (e) => {
    e.preventDefault();
    const body = [`Name: ${form.name}`, `Email: ${form.email}`, form.phone && `Phone: ${form.phone}`, `Topic: ${form.topic}`, '', form.message].filter(Boolean).join('\n');
    window.location.href = `mailto:info@rest-automation.com?subject=${encodeURIComponent(`Project note — ${form.topic}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Page className="pg--contact">
      <div className="ph__row ph__row--crumb">
        <span className="cell cell--mono">REST / Get in Touch</span>
        <span className="cell cell--mono cell--right">Accra · Ghana</span>
      </div>
      <div className="contact">
        <div className="contact__left">
          <div className="cell">
            <p className="eyebrow ph__in" style={{ '--d': '0.05s' }}>
              <i className="sq" />
              {c.eyebrow}
            </p>
            <h1 className="ph__title ph__in" style={{ '--d': '0.12s' }}>
              {c.title}
            </h1>
            <p className="contact__intro ph__in" style={{ '--d': '0.2s' }}>
              {c.intro}
            </p>
          </div>
          <ul className="methods">
            {c.methods.map((m, i) => {
              const inner = (
                <>
                  <span className="methods__icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={ICONS[m.kind]} />
                    </svg>
                  </span>
                  <span className="methods__k">{m.kind}</span>
                  <span className="methods__v">{m.value}</span>
                </>
              );
              return (
                <li key={m.kind} className="cell ph__in" style={{ '--d': `${0.25 + i * 0.05}s` }}>
                  {m.href ? (
                    <a href={m.href} {...(m.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      {inner}
                    </a>
                  ) : (
                    <div>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="cell helps">
            <p className="eyebrow">{c.helps.title}</p>
            <ul className="chev">
              {c.helps.items.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>

        <form className="contact__form cell" onSubmit={submit}>
          <p className="eyebrow">{c.form.eyebrow}</p>
          <h2>{c.form.title}</h2>
          <div className="fields">
            <label>
              <span>Name</span>
              <input required value={form.name} onChange={set('name')} autoComplete="name" />
            </label>
            <label>
              <span>Email</span>
              <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
            </label>
            <label>
              <span>Phone (optional)</span>
              <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </label>
            <label>
              <span>What should we discuss?</span>
              <select value={form.topic} onChange={set('topic')}>
                {c.form.topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="full">
              <span>Message</span>
              <textarea required rows={6} value={form.message} onChange={set('message')} />
            </label>
            <label className="consent full">
              <input type="checkbox" required checked={form.consent} onChange={set('consent')} />
              <span>{c.form.consent}</span>
            </label>
          </div>
          <button className="btn btn--primary" type="submit">
            <span>{c.form.submit}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
          <p className="form-note" aria-live="polite">
            {sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app with the details filled in.'}
          </p>
        </form>
      </div>
    </Page>
  );
}
