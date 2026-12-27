function setupChatKeyboard(input) {
  const isTouchDevice = matchMedia('(pointer: coarse), (max-width: 768px)').matches;
  if (!isTouchDevice) return;

  const form = input.closest('form');
  const keyboard = document.createElement('div');
  keyboard.className = 'app-keyboard';
  keyboard.setAttribute('aria-label', 'Keyboard dalam aplikasi');
  form.insertAdjacentElement('afterend', keyboard);
  input.readOnly = true;
  input.setAttribute('inputmode', 'none');

  let shifted = false;
  let numbers = false;
  const makeRow = (keys, layout) => {
    const row = document.createElement('div');
    row.className = 'app-key-row';
    if (layout) {
      row.dataset.layout = layout;
      row.hidden = layout === 'numbers';
    }
    keys.forEach((key) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'app-key';
      button.dataset.key = key;
      button.textContent = key;
      row.appendChild(button);
    });
    keyboard.appendChild(row);
  };
  const makeAction = (row, label, action, wide = false) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `app-key${wide ? ' key-wide' : ''}`;
    button.dataset.action = action;
    button.textContent = label;
    row.appendChild(button);
  };

  makeRow('qwertyuiop'.split(''), 'letters');
  makeRow('asdfghjkl'.split(''), 'letters');
  const lettersRow = document.createElement('div');
  lettersRow.className = 'app-key-row';
  lettersRow.dataset.layout = 'letters';
  makeAction(lettersRow, '⇧', 'shift', true);
  'zxcvbnm'.split('').forEach((key) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'app-key';
    button.dataset.key = key;
    button.textContent = key;
    lettersRow.appendChild(button);
  });
  makeAction(lettersRow, '⌫', 'backspace', true);
  keyboard.appendChild(lettersRow);

  makeRow('1234567890'.split(''), 'numbers');
  makeRow('@#$%&-*+'.split(''), 'numbers');
  const symbolsRow = document.createElement('div');
  symbolsRow.className = 'app-key-row';
  symbolsRow.dataset.layout = 'numbers';
  symbolsRow.hidden = true;
  makeAction(symbolsRow, 'ABC', 'layout', true);
  ['(', ')', '=', '+'].forEach((key) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'app-key';
    button.dataset.key = key;
    button.textContent = key;
    symbolsRow.appendChild(button);
  });
  makeAction(symbolsRow, '⌫', 'backspace', true);
  keyboard.appendChild(symbolsRow);

  const bottomRow = document.createElement('div');
  bottomRow.className = 'app-key-row';
  makeAction(bottomRow, '?123', 'layout', true);
  [',', ' '].forEach((key) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `app-key${key === ' ' ? ' key-space' : ''}`;
    button.dataset.key = key;
    button.textContent = key === ' ' ? 'Space' : key;
    bottomRow.appendChild(button);
  });
  makeAction(bottomRow, '↵', 'enter', true);
  makeAction(bottomRow, '↓', 'hide', true);
  keyboard.appendChild(bottomRow);

  input.addEventListener('focus', () => keyboard.classList.add('open'));
  keyboard.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button')) event.preventDefault();
  });
  keyboard.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.action === 'hide') {
      keyboard.classList.remove('open');
      input.blur();
      return;
    }
    if (button.dataset.action === 'layout') {
      numbers = !numbers;
      keyboard.querySelectorAll('[data-layout="letters"]').forEach(row => row.hidden = numbers);
      keyboard.querySelectorAll('[data-layout="numbers"]').forEach(row => row.hidden = !numbers);
      return;
    }
    if (button.dataset.action === 'shift') {
      shifted = !shifted;
      keyboard.querySelectorAll('[data-key]').forEach(key => {
        key.textContent = shifted ? key.dataset.key.toUpperCase() : key.dataset.key;
      });
      return;
    }
    if (button.dataset.action === 'backspace') {
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? start;
      const from = start === end ? Math.max(0, start - 1) : start;
      input.setRangeText('', from, end, 'end');
    } else if (button.dataset.action === 'enter') {
      form.requestSubmit();
      return;
    } else if (button.dataset.key !== undefined) {
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? start;
      const value = shifted ? button.dataset.key.toUpperCase() : button.dataset.key;
      input.setRangeText(value, start, end, 'end');
      if (shifted) {
        shifted = false;
        keyboard.querySelectorAll('[data-key]').forEach(key => key.textContent = key.dataset.key);
      }
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
