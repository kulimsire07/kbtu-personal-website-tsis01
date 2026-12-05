/**
 * contact.js — contact form (FR-09, AC-06, AC-07)
 * Static hosting has no PHP mail(), so messages are sent with fetch to Web3Forms.
 * The access key below is a PUBLIC client key by design: it can only deliver
 * messages to the site owner's inbox and grants no account access.
 */
import { t, onLanguageChange } from './i18n.js?v=2.0.1';

const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = '97196a4a-5c00-4320-b979-cb99554bfa1e';
const TIMEOUT_MS = 12000;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const LIMITS = { nameMin: 2, nameMax: 80, messageMin: 10, messageMax: 2000 };

/** Pure validation — returns { field: i18nKey } for every invalid field. */
export function validate({ name = '', email = '', message = '' } = {}) {
  const errors = {};
  const n = name.trim();
  const m = message.trim();
  if (n.length < LIMITS.nameMin || n.length > LIMITS.nameMax) errors.name = 'contact.err.name';
  if (!EMAIL_RE.test(email.trim())) errors.email = 'contact.err.email';
  if (m.length < LIMITS.messageMin || m.length > LIMITS.messageMax) errors.message = 'contact.err.message';
  return errors;
}

function init() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const fields = ['name', 'email', 'message'].map((name) => form.elements.namedItem(name));
  const status = document.getElementById('cf-status');
  const fallback = document.getElementById('cf-fallback');
  const submit = form.querySelector('.form__submit');
  let sending = false;

  const errorEl = (field) => document.getElementById(`${field.id}-error`);

  const renderField = (field, key) => {
    const el = errorEl(field);
    if (key) {
      field.setAttribute('aria-invalid', 'true');
      el.dataset.key = key;
      el.textContent = t(key);
    } else {
      field.removeAttribute('aria-invalid');
      delete el.dataset.key;
      el.textContent = '';
    }
  };

  const setStatus = (key, type = 'info') => {
    status.className = `form__status is-${type}`;
    if (key) { status.dataset.key = key; status.textContent = t(key); }
    else { delete status.dataset.key; status.textContent = ''; }
  };

  const setSending = (value) => {
    sending = value;
    submit.disabled = value;
    submit.textContent = t(value ? 'contact.sending' : 'contact.send');
  };

  const values = () => Object.fromEntries(fields.map((f) => [f.name, f.value]));

  // Validate a field when the visitor leaves it; clear the error as soon as it becomes valid.
  fields.forEach((field) => {
    field.addEventListener('blur', () => {
      if (field.value.trim() === '') return;
      renderField(field, validate(values())[field.name]);
    });
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true' && !validate(values())[field.name]) renderField(field, null);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    fallback.hidden = true;

    // Honeypot: real people never tick the hidden box. Pretend success, send nothing.
    if (Boolean(form.elements.namedItem('botcheck')?.checked)) {
      setStatus('contact.success', 'success');
      form.reset();
      return;
    }

    const data = values();
    const errors = validate(data);
    fields.forEach((field) => renderField(field, errors[field.name]));
    const firstInvalid = fields.find((field) => errors[field.name]);
    if (firstInvalid) {
      setStatus('contact.err.fix', 'error');
      firstInvalid.focus();
      return;
    }

    if (!navigator.onLine) {
      setStatus('contact.offline', 'error');
      fallback.hidden = false;
      return;
    }

    setSending(true);
    setStatus('contact.sending', 'info');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New message from personal website',
          from_name: 'eleonora-tursynkul.freedev.app',
          name: data.name.trim(),
          email: data.email.trim(),
          message: data.message.trim(),
        }),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.message || `HTTP ${response.status}`);
      setStatus('contact.success', 'success');
      fallback.hidden = true;
      form.reset();
    } catch (error) {
      console.warn('[contact]', error.message);
      setStatus('contact.errorSend', 'error');
      fallback.hidden = false;
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  });

  // Re-translate visible messages when the language changes.
  onLanguageChange(() => {
    fields.forEach((field) => {
      const el = errorEl(field);
      if (el.dataset.key) el.textContent = t(el.dataset.key);
    });
    if (status.dataset.key) status.textContent = t(status.dataset.key);
    submit.textContent = t(sending ? 'contact.sending' : 'contact.send');
  });
}

if (typeof document !== 'undefined') init();
