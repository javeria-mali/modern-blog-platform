
import { useState } from 'react';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage('Please enter your email address.');
      return;
    }

    setMessage('Thank you for subscribing! ❤️');
    setEmail('');
  };

  return (
    <section className="newsletter" id="newsletter">
      <span className="section-label">STAY INSPIRED</span>

      <h2>A little inspiration,<br />delivered weekly.</h2>

      <p>
        Join our community and receive thoughtful stories
        and fresh perspectives in your inbox.
      </p>

      <form onSubmit={handleSubmit} className="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Subscribe ↗</button>
      </form>

      {message && <p className="newsletter-message">{message}</p>}

      <small>No spam. Just good stories.</small>
    </section>
  );
}

export default Newsletter;
