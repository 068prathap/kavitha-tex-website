'use client';

import { WHATSAPP_ICON_PATH, whatsappLink } from '@/lib/constants';
import btn from '@/styles/button.module.css';
import styles from './EnquiryForm.module.css';

function EnquiryForm({ text, values }) {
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
      <h3>{text.title}</h3>
      <p className={styles.hint}>{text.hint}</p>
      <div className={styles.field}>
        <label htmlFor="f-name">{text.name}</label>
        <input id="f-name" name="name" type="text" placeholder={text.namePlaceholder} autoComplete="name" />
      </div>
      <div className={styles.field}>
        <label htmlFor="f-type">{text.buyer}</label>
        <select id="f-type" name="buyer">
          {text.buyerTypes.map((type, index) => (
            <option key={values.buyer[index]} value={values.buyer[index]}>
              {type}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="f-product">{text.product}</label>
        <select id="f-product" name="product">
          {text.productTypes.map((product, index) => (
            <option key={values.product[index]} value={values.product[index]}>
              {product}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="f-msg">{text.message}</label>
        <textarea id="f-msg" name="message" placeholder={text.messagePlaceholder} />
      </div>
      <button type="submit" className={`${btn.btn} ${btn.whatsapp} ${styles.submit}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={WHATSAPP_ICON_PATH} />
        </svg>
        {text.submit}
      </button>
    </form>
  );
}

export default EnquiryForm;
