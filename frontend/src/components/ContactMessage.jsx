import React, { useState } from 'react';

const endpoint = import.meta.env.VITE_CONTACT_API_URL?.replace(/\/$/, '');

export default function ContactMessage() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  if (!endpoint) return null;

  async function send(event) {
    event.preventDefault();
    setSending(true);
    setStatus('');
    try {
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const response = await fetch(`${endpoint}/sendmessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Message could not be sent');
      form.reset();
      setStatus('Message sent. Thank you!');
    } catch {
      setStatus('Message could not be sent. Please use the email link instead.');
    } finally {
      setSending(false);
    }
  }

  return <form className="contact-message" onSubmit={send}>
    <h3>Send a message</h3>
    <div className="contact-fields">
      <label>Name<input name="name" autoComplete="name" maxLength="100" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
    </div>
    <label>Subject<input name="subject" maxLength="150" required /></label>
    <label>Message<textarea name="message" rows="5" maxLength="5000" required /></label>
    <button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}
