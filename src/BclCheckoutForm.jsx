import { useEffect, useState } from 'react';
import './bclCheckout.css';

const formUrls = {
  basic: import.meta.env.VITE_BCL_TEST_BASIC_EMBED_URL || 'https://karyahub.bcl.my/embed/form/pakar-neon-classic-8-huruf',
  plus: import.meta.env.VITE_BCL_TEST_PLUS_EMBED_URL || 'https://karyahub.bcl.my/embed/form/pakar-neon-classic-15-huruf',
  custom: import.meta.env.VITE_BCL_TEST_CUSTOM_EMBED_URL || 'https://karyahub.bcl.my/embed/form/pakar-neon-classic-deposit-custom',
};

function getEmbedUrl(tier) {
  try {
    const url = new URL(formUrls[tier]);
    if (
      url.protocol === 'https:' &&
      /^[a-z\d-]+\.bcl\.my$/.test(url.hostname) &&
      !url.username && !url.password && !url.port &&
      /^\/embed\/form\/[a-z\d-]+\/?$/i.test(url.pathname)
    ) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

function BclTestEmbed({ url }) {
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://bcl.my/js/bc-encrypted-payment-embed.js';
    script.async = true;
    script.onerror = () => setLoadFailed(true);
    document.body.append(script);
    return () => script.remove();
  }, []);

  return loadFailed
    ? <p className="checkout-error" role="alert">Borang BCL gagal dimuatkan. Muat semula halaman untuk cuba lagi.</p>
    : <div id="bcl-payment-form" data-url={url} />;
}

export function BclCheckoutForm({ order }) {
  const [submitted, setSubmitted] = useState(false);
  const embedUrl = getEmbedUrl(order.tier);

  function tryCheckout(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="checkout-card bcl-checkout-card" aria-labelledby="bcl-checkout-title">
      <p className="checkout-kicker">{embedUrl ? 'BCL Test Mode' : 'Simulasi lokal'}</p>
      <h1 id="bcl-checkout-title">Maklumat &amp; bayaran</h1>
      {embedUrl ? <BclTestEmbed url={embedUrl} /> : (
        <>
          <p className="checkout-lead">Borang contoh untuk uji susunan checkout. Guna maklumat rekaan.</p>
          <form onSubmit={tryCheckout}>
            <div className="checkout-fields">
              <label className="field-wide">Nama penuh<input required placeholder="Contoh: Amin Demo" /></label>
              <label>Nombor telefon<input type="tel" required placeholder="01X-XXXXXXX" /></label>
              <label>Emel (pilihan)<input type="email" /></label>
              <label className="field-wide">Alamat penghantaran<input required /></label>
              <label>Poskod<input inputMode="numeric" pattern="[0-9]{5}" maxLength={5} required /></label>
              <label>Bandar<input required /></label>
              <label className="field-wide">Negeri<input required /></label>
            </div>
            <fieldset className="bcl-payment-options">
              <legend>Kaedah bayaran contoh</legend>
              <label><input type="radio" name="demo-method" value="fpx" defaultChecked /> FPX</label>
              <label><input type="radio" name="demo-method" value="duitnow" /> DuitNow QR</label>
            </fieldset>
            <button className="checkout-pay" type="submit">Uji bayaran RM{order.price}</button>
            {submitted && <p className="bcl-checkout-status" role="status">Simulasi selesai. Tiada bayaran atau pesanan dihantar.</p>}
          </form>
        </>
      )}
    </section>
  );
}
