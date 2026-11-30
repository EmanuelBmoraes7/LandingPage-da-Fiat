/* ==========================================================================
   form.js — Contact form validation and submission
   No backend in this version: shows success state and could be wired to
   WhatsApp, EmailJS, or a real endpoint by editing the submit handler.
   ========================================================================== */

(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  if (!form) return;

  /**
   * Phone mask for Brazilian numbers: (XX) X XXXX-XXXX or (XX) XXXX-XXXX
   */
  const phoneInput = form.querySelector('#form-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{1})(\d{4})(\d{0,4}).*/, '($1) $2 $3-$4');
      } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
      }
      e.target.value = v;
    });
  }

  /**
   * Validators for each field name.
   * Returns null if valid, or an error message string.
   */
  const validators = {
    name: (value) => {
      const v = value.trim();
      if (!v) return 'Informe seu nome.';
      if (v.length < 2) return 'Nome muito curto.';
      return null;
    },
    phone: (value) => {
      const digits = value.replace(/\D/g, '');
      if (!digits) return 'Informe seu telefone.';
      if (digits.length < 10) return 'Telefone incompleto.';
      return null;
    },
    model: (value) => {
      if (!value) return 'Selecione um modelo.';
      return null;
    }
  };

  /**
   * Display or clear an error for a given field.
   */
  function setFieldError(field, message) {
    const errorEl = form.querySelector(`[data-error-for="${field.id}"]`);
    if (message) {
      field.classList.add('invalid');
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      field.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  /**
   * Validate a single field by name; returns true if valid.
   */
  function validateField(name) {
    const field = form.elements[name];
    if (!field) return true;
    const validator = validators[name];
    if (!validator) return true;
    const error = validator(field.value);
    setFieldError(field, error);
    return !error;
  }

  // Validate on blur (after user leaves field)
  Object.keys(validators).forEach(name => {
    const field = form.elements[name];
    if (field) {
      field.addEventListener('blur', () => validateField(name));
      field.addEventListener('input', () => {
        // Clear error as the user fixes it
        if (field.classList.contains('invalid')) validateField(name);
      });
    }
  });

  /**
   * Submit handler.
   * Currently: validates, simulates success, and offers WhatsApp fallback.
   * To wire a real backend, replace the simulation block with a fetch() call.
   */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const allValid = Object.keys(validators)
      .map(validateField)
      .every(Boolean);

    if (!allValid) {
      // Focus first invalid field
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Gather data
    const formData = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      model: form.elements.model.value,
      message: form.elements.message.value.trim()
    };

    // Build a WhatsApp deeplink as a friendly fallback / primary CTA
    const text =
      `Olá! Meu nome é ${formData.name}.\n` +
      `Tenho interesse no modelo: ${formData.model}.\n` +
      `Telefone: ${formData.phone}.\n` +
      (formData.message ? `\nObs: ${formData.message}` : '');

    const waUrl = `https://wa.me/556332283900?text=${encodeURIComponent(text)}`;

    // Show success state
    form.classList.add('success');

    // Inject success message
    let successMsg = form.querySelector('.form-success-message');
    if (!successMsg) {
      successMsg = document.createElement('p');
      successMsg.className = 'form-success-message';
      form.appendChild(successMsg);
    }
    successMsg.innerHTML =
      `Recebido, <strong>${formData.name.split(' ')[0]}</strong>. ` +
      `Um consultor entrará em contato em breve. ` +
      `<br /><br />` +
      `<a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="margin-top: 1rem;">Falar agora pelo WhatsApp</a>`;

    // Update title
    const title = form.querySelector('.contact-form-title');
    if (title) title.textContent = 'Recebemos seu contato!';
  });
})();
