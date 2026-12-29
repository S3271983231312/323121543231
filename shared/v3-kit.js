(function (global) {
  const enhancedSelects = new WeakMap();

  function buildDropdownUI(select) {
    let wrap = enhancedSelects.get(select);
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'v3-dd';
      if (select.dataset.ddAlign === 'right') wrap.classList.add('align-right');
      select.style.display = 'none';
      select.parentNode.insertBefore(wrap, select.nextSibling);
      enhancedSelects.set(select, wrap);
    }

    const opts = Array.from(select.options);
    const active = opts.find(o => o.selected) || opts[0];
    wrap.innerHTML = `
      <button type="button" class="v3-dd-btn" aria-haspopup="listbox" aria-expanded="false">
        <span class="v3-dd-label">${global.ECO.escapeHtml(active ? active.textContent : '')}</span>
        <svg class="v3-dd-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6"></path>
        </svg>
      </button>
      <div class="v3-dd-menu" role="listbox">
        ${opts.map((o, idx) => `
          <button type="button" class="v3-dd-opt ${o.selected ? 'selected' : ''}" role="option" aria-selected="${o.selected}" data-val="${global.ECO.escapeHtml(o.value)}" data-idx="${idx}">
            <span>${global.ECO.escapeHtml(o.textContent)}</span>
            <span>${o.selected ? '✓' : ''}</span>
          </button>
        `).join('')}
      </div>
    `;

    const btn = wrap.querySelector('.v3-dd-btn');
    const menu = wrap.querySelector('.v3-dd-menu');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('open');
      document.querySelectorAll('.v3-dd.open').forEach(x => {
        x.classList.remove('open');
        const b = x.querySelector('.v3-dd-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        if (menu) {
          menu.style.left = '';
          menu.style.right = '';
        }
        wrap.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        if (menu) {
          const vw = window.innerWidth || document.documentElement.clientWidth;
          const r = menu.getBoundingClientRect();
          if (r.right > vw - 10) {
            menu.style.left = 'auto';
            menu.style.right = '0';
            const r2 = menu.getBoundingClientRect();
            if (r2.left < 10) menu.style.right = `${Math.round(r2.left - 10)}px`;
          } else if (r.left < 10) {
            menu.style.left = `${Math.round(10 - r.left)}px`;
          }
        }
      }
    });

    wrap.querySelectorAll('.v3-dd-opt').forEach(optBtn => {
      optBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        select.value = optBtn.dataset.val;
        wrap.classList.remove('open');
        buildDropdownUI(select);
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });

    return wrap;
  }

  let ddGlobalWired = false;
  function initDropdowns(selector) {
    document.querySelectorAll(selector || 'select[data-v3-dd]').forEach(sel => buildDropdownUI(sel));
    if (!ddGlobalWired) {
      ddGlobalWired = true;
      document.addEventListener('click', () => {
        document.querySelectorAll('.v3-dd.open').forEach(x => {
          x.classList.remove('open');
          const b = x.querySelector('.v3-dd-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.v3-dd.open').forEach(x => {
            x.classList.remove('open');
            const b = x.querySelector('.v3-dd-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
      });
    }
  }

  function wireHeaderSearch(inputEl, btnEl, openGlobalFn) {
    if (!inputEl) return;
    const go = () => openGlobalFn(inputEl.value.trim());
    if (btnEl) btnEl.addEventListener('click', go);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        go();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        inputEl.focus();
      }
    });
  }

  global.ECO_V3 = {
    initDropdowns,
    wireHeaderSearch
  };
})(typeof window !== 'undefined' ? window : globalThis);
