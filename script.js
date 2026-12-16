document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initFilters();
  initScheduleTabs();
  initNewsModal();
  initApplicantModal();
  initGalleryLightbox();
  initContactForm();
  initPreviewExportBar();
});

function initNavigation() {
  const path = window.location.pathname;
  const currentFile = path.endsWith('/') || path === '' ? 'index.html' : path.split('/').pop();

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentFile) {
      link.classList.add('is-active');
      const parentDropdown = link.closest('.nav-item');
      if (parentDropdown) {
        const trigger = parentDropdown.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.classList.add('is-active');
      }
    }
  });

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
  }

  const dropdownItems = document.querySelectorAll('.nav-item[data-dropdown]');
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const willOpen = !item.classList.contains('is-open');
      dropdownItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.nav-dropdown-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-item[data-dropdown]')) {
      dropdownItems.forEach((item) => {
        item.classList.remove('is-open');
        const btn = item.querySelector('.nav-dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      dropdownItems.forEach((item) => {
        item.classList.remove('is-open');
        const btn = item.querySelector('.nav-dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

function initFilters() {
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach((group) => {
    const targetSelector = group.getAttribute('data-target');
    const items = targetSelector ? document.querySelectorAll(targetSelector) : [];
    const buttons = group.querySelectorAll('[data-filter]');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const value = button.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.remove('is-active'));
        button.classList.add('is-active');

        items.forEach((item) => {
          const itemCategory = item.getAttribute('data-category') || '';
          const categories = itemCategory.split(' ');
          const match = value === 'all' || categories.includes(value);
          item.style.display = match ? '' : 'none';
        });
      });
    });
  });

  const deptSearch = document.getElementById('department-search');
  if (deptSearch) {
    deptSearch.addEventListener('input', () => {
      const query = deptSearch.value.trim().toLowerCase();
      document.querySelectorAll('[data-dept-card]').forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }
}

function initScheduleTabs() {
  const tabs = document.querySelectorAll('[data-schedule-tab]');
  const panels = document.querySelectorAll('[data-schedule-panel]');
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-schedule-tab');
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach((panel) => {
        const match = panel.getAttribute('data-schedule-panel') === target;
        panel.style.display = match ? 'block' : 'none';
      });
    });
  });
}

function initNewsModal() {
  const modal = document.getElementById('news-modal');
  if (!modal) return;

  const titleEl = modal.querySelector('#news-modal-title');
  const metaEl = modal.querySelector('#news-modal-meta');
  const bodyEl = modal.querySelector('#news-modal-body');
  const closeBtn = modal.querySelector('[data-close-modal]');

  document.querySelectorAll('[data-news-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-news-card]');
      if (!card) return;
      titleEl.textContent = card.getAttribute('data-title') || '';
      metaEl.textContent = card.getAttribute('data-meta') || '';
      bodyEl.textContent = card.getAttribute('data-full') || '';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

function initApplicantModal() {
  const modal = document.getElementById('apply-modal');
  const openButtons = document.querySelectorAll('[data-open-apply]');
  if (!modal || !openButtons.length) return;

  const closeBtn = modal.querySelector('[data-close-modal]');
  const form = modal.querySelector('#apply-form');
  const statusEl = modal.querySelector('#apply-status');

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }
    });
  });

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.querySelector('#apply-name').value.trim();
      const phone = form.querySelector('#apply-phone').value.trim();
      const email = form.querySelector('#apply-email').value.trim();
      const program = form.querySelector('#apply-program').value;

      if (name.length < 3 || phone.length < 7 || !email.includes('@') || !program) {
        statusEl.className = 'form-status is-error';
        statusEl.textContent = 'Пожалуйста, корректно заполните ФИО, контактный телефон, адрес электронной почты и направление обучения.';
        return;
      }

      statusEl.className = 'form-status is-success';
      statusEl.textContent =
        `Предварительная заявка принята в демонстрационном режиме (${name}, направление «${program}»). Официальное зачисление в вузы КР проходит через АИС «Онлайн зачисление» (2020.edu.gov.kg).`;
      form.reset();
    });
  }
}

function initGalleryLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));
  if (!lightbox || !triggers.length) return;

  const imgEl = lightbox.querySelector('#lightbox-image');
  const titleEl = lightbox.querySelector('#lightbox-title');
  const descEl = lightbox.querySelector('#lightbox-desc');
  const prevBtn = lightbox.querySelector('#lightbox-prev');
  const nextBtn = lightbox.querySelector('#lightbox-next');
  const closeBtn = lightbox.querySelector('[data-close-modal]');

  let currentIndex = 0;

  function showImage(index) {
    const visibleTriggers = triggers.filter((btn) => btn.closest('.gallery-item').style.display !== 'none');
    const list = visibleTriggers.length ? visibleTriggers : triggers;
    currentIndex = (index + list.length) % list.length;
    const active = list[currentIndex];
    const thumb = active.querySelector('img');
    imgEl.src = thumb.getAttribute('src');
    imgEl.alt = thumb.getAttribute('alt') || '';
    titleEl.textContent = active.getAttribute('data-title') || '';
    descEl.textContent = active.getAttribute('data-desc') || '';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const visibleTriggers = triggers.filter((item) => item.closest('.gallery-item').style.display !== 'none');
      const idx = visibleTriggers.indexOf(btn);
      showImage(idx >= 0 ? idx : 0);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showImage(currentIndex + 1));

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = document.getElementById('contact-status');

  const fields = {
    name: {
      el: document.getElementById('contact-name'),
      err: document.getElementById('err-name'),
      validate: (val) => (val.trim().length >= 2 ? '' : 'Введите имя и фамилию (минимум 2 символа).'),
    },
    email: {
      el: document.getElementById('contact-email'),
      err: document.getElementById('err-email'),
      validate: (val) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Введите корректный адрес электронной почты.'),
    },
    subject: {
      el: document.getElementById('contact-subject'),
      err: document.getElementById('err-subject'),
      validate: (val) => (val.trim().length >= 3 ? '' : 'Укажите тему обращения.'),
    },
    message: {
      el: document.getElementById('contact-message'),
      err: document.getElementById('err-message'),
      validate: (val) => (val.trim().length >= 10 ? '' : 'Сообщение должно содержать не менее 10 символов.'),
    },
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let hasError = false;

    Object.values(fields).forEach((field) => {
      const msg = field.validate(field.el.value);
      field.err.textContent = msg;
      if (msg) hasError = true;
    });

    if (hasError) {
      statusEl.className = 'form-status is-error';
      statusEl.textContent = 'Проверьте корректность заполнения отмеченных полей формы.';
      return;
    }

    const senderName = fields.name.el.value.trim();
    statusEl.className = 'form-status is-success';
    statusEl.textContent =
      `Спасибо, ${senderName}! Обращение зарегистрировано в демонстрационном режиме (статический сайт GitHub Pages). Для прямой связи напишите на office@keu.kg или подключите серверный обработчик (например, Formspree / собственный API).`;
    form.reset();
  });
}

function initPreviewExportBar() {
  const host = window.location.hostname;
  const isPreview = host === 'localhost' || host === '127.0.0.1' || host.endsWith('.run.app');
  if (!isPreview) return;

  const footer = document.querySelector('.site-footer .container');
  if (!footer) return;

  const box = document.createElement('div');
  box.style.marginTop = '20px';
  box.style.paddingTop = '16px';
  box.style.borderTop = '1px solid rgba(255,255,255,0.12)';
  box.style.display = 'flex';
  box.style.flexWrap = 'wrap';
  box.style.alignItems = 'center';
  box.style.gap = '10px';
  box.innerHTML = `
    <span style="font-size:0.875rem;color:rgba(248,250,252,0.8);margin-right:6px;">Скачать файлы сайта:</span>
    <a href="/download/index.html" download="index.html" class="btn btn-outline-light" style="min-height:36px;padding:6px 14px;font-size:0.85rem;">index.html</a>
    <a href="/download/style.css" download="style.css" class="btn btn-outline-light" style="min-height:36px;padding:6px 14px;font-size:0.85rem;">style.css</a>
    <a href="/download/script.js" download="script.js" class="btn btn-outline-light" style="min-height:36px;padding:6px 14px;font-size:0.85rem;">script.js</a>
    <a href="/download/keu-site.zip" download="keu-site.zip" class="btn btn-gold" style="min-height:36px;padding:6px 14px;font-size:0.85rem;">Все файлы (ZIP)</a>
    <a href="/download" class="btn btn-outline-light" style="min-height:36px;padding:6px 14px;font-size:0.85rem;">Все страницы</a>
  `;
  footer.appendChild(box);
}

