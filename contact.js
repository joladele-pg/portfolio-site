'use strict';
(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const summary = document.querySelector('#error-summary');
  const list = document.querySelector('#error-list');
  const status = document.querySelector('#form-status');
  const fields = [
    { id: 'contact-name', error: 'name-error', validate: value => value.trim() ? '' : 'Enter your name.' },
    { id: 'contact-email', error: 'email-error', validate: value => !value.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a complete email address, such as name@example.com.' },
    { id: 'contact-subject', error: 'subject-error', validate: value => value.trim() ? '' : 'Enter a subject.' },
    { id: 'contact-message', error: 'message-error', validate: value => value.trim().length >= 20 ? '' : 'Write a message of at least 20 characters.' }
  ];
  let attempted = false;
  function validateField(field) {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.error);
    const message = field.validate(input.value);
    error.textContent = message;
    error.hidden = !message;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    return message;
  }
  function updateSummary() {
    list.replaceChildren();
    fields.forEach(field => {
      const message = validateField(field);
      if (!message) return;
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + field.id;
      link.textContent = message;
      link.addEventListener('click', event => { event.preventDefault(); document.getElementById(field.id).focus(); });
      item.append(link);
      list.append(item);
    });
    summary.hidden = list.children.length === 0;
    return summary.hidden;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    attempted = true;
    status.textContent = '';
    if (!updateSummary()) { summary.focus(); return; }
    status.textContent = 'Your entries pass the checks. This is a practice form; no message has been sent or saved.';
  });
  fields.forEach(field => document.getElementById(field.id).addEventListener('input', () => {
    status.textContent = '';
    if (!attempted) return;
    // Let users correct a field without repeating its old error as they type.
    // The next submit checks every field again, including its full format.
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.error);
    error.textContent = '';
    error.hidden = true;
    input.removeAttribute('aria-invalid');
    const summaryLink = list.querySelector('a[href="#' + field.id + '"]');
    if (summaryLink) summaryLink.parentElement.remove();
    summary.hidden = list.children.length === 0;
  }));
  // Enable submission only after the local handler is installed. With JS off,
  // a disabled default submit button also prevents implicit Enter submission.
  form.querySelector('button[type="submit"]').disabled = false;
})();
