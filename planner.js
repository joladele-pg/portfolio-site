'use strict';
(() => {
  const tipButton = document.querySelector('#next-tip');
  const tip = document.querySelector('#learning-tip');
  const form = document.querySelector('#goal-form');
  const input = document.querySelector('#goal-input');
  const preview = document.querySelector('#goal-preview');
  const error = document.querySelector('#goal-error');
  const list = document.querySelector('#goal-list');
  const status = document.querySelector('#goal-status');
  const tips = [
    'Start with one small task you can finish today.',
    'Try the example yourself before reading the solution.',
    'Use your keyboard to test every control on your page.',
    'Explain what your code does in your own words.'
  ];
  let tipIndex = 0;
  tipButton.addEventListener('click', () => {
    tipIndex = (tipIndex + 1) % tips.length;
    tip.textContent = tips[tipIndex];
  });
  input.addEventListener('input', () => {
    const hasTask = input.value.trim().length > 0;
    preview.textContent = hasTask ? `Next task: ${input.value.trim()}` : 'Your task preview will appear here.';
    preview.classList.toggle('has-task', hasTask);
    if (hasTask) {
      error.hidden = true;
      input.removeAttribute('aria-invalid');
    }
  });
  form.noValidate = true;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const taskText = input.value.trim();
    if (!taskText) {
      error.textContent = 'Enter a task before adding it.';
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    const item = document.createElement('li');
    const label = document.createElement('span');
    const removeButton = document.createElement('button');
    label.textContent = taskText;
    removeButton.type = 'button';
    removeButton.className = 'button secondary';
    removeButton.textContent = 'Remove';
    removeButton.setAttribute('aria-label', `Remove task: ${taskText}`);
    removeButton.addEventListener('click', () => {
      item.remove();
      status.textContent = `Task removed. ${list.children.length} tasks remaining.`;
      input.focus();
    });
    item.appendChild(label);
    item.appendChild(removeButton);
    list.appendChild(item);
    status.textContent = `Task added. ${list.children.length} tasks in your list.`;
    input.value = '';
    preview.textContent = 'Your task preview will appear here.';
    preview.classList.remove('has-task');
    input.focus();
  });
})();
