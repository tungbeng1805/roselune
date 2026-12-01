import intlTelInput from './intl-tel-input-v29.5.12.js';

class RoselunePhone extends HTMLElement {
  connectedCallback() {
    const input = this.querySelector('input[type="tel"]');
    if (!input || this.phone) return;

    this.phone = intlTelInput(input, {
      initialCountry: this.dataset.country || 'us',
      separateDialCode: true,
      strictMode: true,
    });
  }

  disconnectedCallback() {
    this.phone?.destroy();
    this.phone = null;
  }
}

if (!customElements.get('roselune-phone')) customElements.define('roselune-phone', RoselunePhone);
