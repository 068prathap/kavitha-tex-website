'use client';

import { WHATSAPP_ICON_PATH, whatsappLink } from '@/lib/constants';
import btn from '@/styles/button.module.css';
import styles from './EnquiryForm.module.css';

const BUYER_TYPES = ['Shop / retailer', 'Dealer / wholesaler', 'End customer', 'Other'];
const PRODUCTS = ['Standard border gamcha', 'Thalapathy border gamcha', 'Both', 'Not sure yet'];

function EnquiryForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('name').trim();
    const message = data.get('message').trim();

    const lines = [
      'Hi S. Kavitha Tex, I have an enquiry.',
      name && `Name: ${name}`,
      `I am a: ${data.get('buyer')}`,
      `Interested in: ${data.get('product')}`,
      message && `Details: ${message}`,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3>Send an enquiry</h3>
      <p className={styles.hint}>Fill this in and we&apos;ll open WhatsApp with your message ready to send.</p>
      <div className={styles.field}>
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" placeholder="Name" autoComplete="name" />
      </div>
      <div className={styles.field}>
        <label htmlFor="f-type">I am a</label>
        <select id="f-type" name="buyer">
          {BUYER_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="f-product">Interested in</label>
        <select id="f-product" name="product">
          {PRODUCTS.map((product) => (
            <option key={product}>{product}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="f-msg">Message (quantity, colours, white or dyed…)</label>
        <textarea id="f-msg" name="message" placeholder="e.g. 500 pieces, Thalapathy border, white body" />
      </div>
      <button type="submit" className={`${btn.btn} ${btn.whatsapp} ${styles.submit}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={WHATSAPP_ICON_PATH} />
        </svg>
        Send on WhatsApp
      </button>
    </form>
  );
}

export default EnquiryForm;
