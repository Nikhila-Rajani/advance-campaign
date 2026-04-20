/* ==============================
   APP.JS – Campaign Wizard Logic
============================== */

// ─── Navigation ──────────────────────────────────────────────
function goToPage(n) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById('page-' + n);
  if (target) {
    target.classList.remove('hidden');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Page 1: Choose Import Method ────────────────────────────
function initPage1() {
  const cards = document.querySelectorAll('#page-1 .method-card');
  const nextBtn = document.getElementById('p1Next');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => {
        c.classList.remove('selected');
        c.querySelector('.method-card-check').classList.remove('active');
      });
      card.classList.add('selected');
      card.querySelector('.method-card-check').classList.add('active');
      nextBtn.disabled = false;
    });
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const selected = document.querySelector('#page-1 .method-card.selected');
    if (!selected) return;
    const method = selected.dataset.method;
    if (method === 'csv') {
      goToPage(3);
    } else if (method === 'lookalike') {
      goToPage(5);
    } else {
      goToPage(2);
    }
  });
}

// ─── Page 2: LinkedIn URL ─────────────────────────────────────
function initPage2() {
  const validateBtn = document.getElementById('validateBtn');
  const urlInput    = document.getElementById('linkedinUrl');
  const errorEl     = document.getElementById('urlError');
  const successEl   = document.getElementById('urlSuccess');
  const nextBtn     = document.getElementById('p2Next');

  validateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const val = urlInput.value.trim();
    errorEl.classList.add('hidden');
    successEl.classList.add('hidden');
    urlInput.classList.remove('error', 'success');

    if (!val) {
      urlInput.classList.add('error');
      errorEl.textContent = 'Please enter a URL.';
      errorEl.classList.remove('hidden');
      return;
    }
    if (!val.startsWith('https://www.linkedin.com') && !val.startsWith('https://linkedin.com')) {
      urlInput.classList.add('error');
      errorEl.textContent = 'Please enter a valid LinkedIn URL.';
      errorEl.classList.remove('hidden');
      return;
    }
    urlInput.classList.add('success');
    successEl.classList.remove('hidden');
  });

  urlInput.addEventListener('input', () => {
    urlInput.classList.remove('success', 'error');
    successEl.classList.add('hidden');
    errorEl.classList.add('hidden');
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToPage(3);
  });
}

// ─── Page 4: Mapping Screen ───────────────────────────────────
function initPage4() {
  const nextBtn       = document.getElementById('p4Next');
  const clearBtn      = document.getElementById('clearMatchedBtn');
  const searchInput   = document.getElementById('unmappedSearch');
  const unmappedItems = document.querySelectorAll('.unmapped-item');

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToPage(5);
  });

  clearBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.map-select').forEach(sel => sel.selectedIndex = 0);
    unmappedItems.forEach(item => item.classList.remove('hidden'));
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    unmappedItems.forEach(item => {
      const text = item.dataset.field.toLowerCase();
      item.classList.toggle('hidden', !text.includes(q));
    });
  });

  // Drag from unmapped panel
  unmappedItems.forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', item.dataset.field);
      item.style.opacity = '0.4';
    });
    item.addEventListener('dragend', () => {
      item.style.opacity = '';
    });
  });

  // Drop onto map rows
  document.querySelectorAll('.map-row').forEach(row => {
    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      row.style.background = 'var(--primary-light)';
    });
    row.addEventListener('dragleave', () => {
      row.style.background = '';
    });
    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.style.background = '';
      const field = e.dataTransfer.getData('text/plain');
      const select = row.querySelector('.map-select');
      if (select) {
        let found = false;
        for (let opt of select.options) {
          if (opt.text.startsWith(field)) { select.value = opt.value; found = true; break; }
        }
        if (!found) {
          const opt = new Option(field, field);
          select.add(opt);
          select.value = field;
        }
        unmappedItems.forEach(item => {
          if (item.dataset.field === field) item.classList.add('hidden');
        });
      }
    });
  });
}

// ─── Page 5: Lookalike Audience ───────────────────────────────
function initPage5() {
  const nextBtn = document.getElementById('p5Next');
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    alert('🎉 Campaign setup complete! Proceeding to Sender Profiles...');
  });
}

// ─── Collapse / Expand sections ──────────────────────────────
function initCollapseButtons() {
  document.querySelectorAll('.collapse-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const body = document.getElementById(btn.dataset.target);
      if (!body) return;
      body.classList.toggle('collapsed');
      btn.classList.toggle('closed');
    });
  });

  // Section header click toggles — but NOT if clicking a button inside it
  document.querySelectorAll('.section-header').forEach(header => {
    header.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      const btn = header.querySelector('.collapse-btn');
      if (btn) btn.click();
    });
  });
}

// ─── Bootstrap ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initPage1();
  initPage2();
  initPage4();
  initPage5();
  initCollapseButtons();
  goToPage(1);
});