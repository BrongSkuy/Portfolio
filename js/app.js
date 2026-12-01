/**
 * Claude Warm Editorial — Application Logic
 * Portfolio Muhammad Faiz Rabbani
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initProjects();
  initCertificates();
  initModal();
  initCopyActions();
  initContactForm();
});

/* --------------------------------------------------------------------------
   Navigation & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const cvDropdownBtn = document.getElementById('cvDropdownBtn');
  const cvDropdown = document.getElementById('cvDropdown');

  const iconClose = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
  const iconMenu = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.innerHTML = isOpen ? iconClose : iconMenu;
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = iconMenu;
      });
    });
  }

  if (cvDropdownBtn && cvDropdown) {
    cvDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = cvDropdown.classList.toggle('open');
      cvDropdownBtn.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!cvDropdown.contains(e.target)) {
        cvDropdown.classList.remove('open');
        cvDropdownBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 130;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   Projects Rendering, Filtering & Progressive Disclosure (6 -> 15)
   -------------------------------------------------------------------------- */
function initProjects() {
  const container = document.getElementById('projectsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const moreWrap = document.getElementById('projectsMoreWrap');
  const toggleBtn = document.getElementById('toggleProjectsBtn');

  if (!container || !PORTFOLIO_DATA || !PORTFOLIO_DATA.projects) return;

  const INITIAL_LIMIT = 6;
  let activeCategory = 'all';
  let isExpanded = false;

  function renderProjects() {
    container.innerHTML = '';

    const filtered = activeCategory === 'all'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter(p =>
          Array.isArray(p.category) ? p.category.includes(activeCategory) : p.category === activeCategory
        );

    const shouldSlice = activeCategory === 'all' && !isExpanded && filtered.length > INITIAL_LIMIT;
    const visibleItems = shouldSlice ? filtered.slice(0, INITIAL_LIMIT) : filtered;

    visibleItems.forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card';

      const stackPreview = project.tags.slice(0, 4).join(' · ');
      const hasPublicUrl = project.liveUrl && /^https:\/\//i.test(project.liveUrl);
      const cleanDomain = hasPublicUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
      const hasVideos = Array.isArray(project.videos) && project.videos.length > 0;
      const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
      const detailBtnLabel = hasVideos
        ? `Putar ${project.videos.length} Video &amp; Studi Kasus`
        : hasGallery
          ? `Lihat ${project.gallery.length} Flyer &amp; Audit QC`
          : 'Baca Studi Kasus';
      const statusBadgeHtml = project.statusBadge
        ? `<span class="project-status-pill${project.statusBadge === 'LIVE PRODUCTION' ? ' is-live' : ''}">${project.statusBadge}</span>`
        : '';
      const impactHtml = project.impact
        ? `<div class="project-impact-strip">${project.impact}</div>`
        : '';

      card.innerHTML = `
        <div class="project-frame">
          <img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.src='assets/img/projects/dwitunggal_portal_ui.webp'">
        </div>
        <div class="project-info">
          <div class="project-eyebrow-row">
            <span class="project-context">${project.context || 'STUDI KASUS'}</span>
            ${hasPublicUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-live-inline">${cleanDomain} ↗</a>` : statusBadgeHtml}
          </div>
          <h3 class="project-title">${project.title}</h3>
          ${impactHtml}
          <p class="project-summary">${project.summary}</p>
          <div class="project-stack-line">${stackPreview}</div>
          <div class="project-actions">
            <button type="button" class="btn-detail" data-project-id="${project.id}">
              ${detailBtnLabel}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          </div>
        </div>
      `;

      container.appendChild(card);
    });

    container.querySelectorAll('.btn-detail').forEach(btn => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.getAttribute('data-project-id'));
      });
    });

    if (moreWrap && toggleBtn) {
      if (activeCategory === 'all' && filtered.length > INITIAL_LIMIT) {
        moreWrap.style.display = 'flex';
        toggleBtn.textContent = isExpanded
          ? 'Ringkas Tampilan (6 Unggulan)'
          : `Tampilkan Semua ${filtered.length} Proyek`;
      } else {
        moreWrap.style.display = 'none';
      }
    }
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter');
      renderProjects();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      renderProjects();
      if (!isExpanded) {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  renderProjects();
}

/* --------------------------------------------------------------------------
   Certificates Rendering (Executive Credential Ledger)
   -------------------------------------------------------------------------- */
function initCertificates() {
  const container = document.getElementById('certsGrid');
  if (!container || !PORTFOLIO_DATA || !PORTFOLIO_DATA.certificates) return;

  container.innerHTML = '';

  PORTFOLIO_DATA.certificates.forEach(cert => {
    const row = document.createElement('div');
    row.className = `cert-row${cert.featured ? ' featured' : ''}`;

    const badgeClass = cert.featured ? 'tag tag-accent' : 'tag tag-ghost';
    const badgeHtml = cert.badge ? `<span class="${badgeClass}">${cert.badge}</span>` : '';

    row.innerHTML = `
      <div class="cert-row-year">${cert.year}</div>
      <div class="cert-row-main">
        <div class="cert-row-top">
          ${badgeHtml}
          <h4 class="cert-row-title">${cert.title}</h4>
        </div>
        <p class="cert-row-issuer">${cert.issuer}</p>
      </div>
      <div>
        <a href="${cert.pdf}" target="_blank" rel="noopener noreferrer" class="cert-row-link">
          Lihat PDF ↗
        </a>
      </div>
    `;
    container.appendChild(row);
  });
}

/* --------------------------------------------------------------------------
   Project Detail Modal
   -------------------------------------------------------------------------- */
function initModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');

  if (!modal || !closeBtn) return;

  function closeModal() {
    modal.querySelectorAll('video').forEach(v => {
      v.pause();
    });
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

function openProjectModal(projectId) {
  const modal = document.getElementById('projectModal');
  const body = document.getElementById('modalBody');
  const title = document.getElementById('modalTitle');
  const eyebrow = document.getElementById('modalEyebrow');
  if (!modal || !body || !title) return;

  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  title.textContent = project.title;
  if (eyebrow) eyebrow.textContent = project.context || project.subtitle || 'STUDI KASUS SISTEM';

  const highlightsHtml = project.highlights.map(h => `<li style="margin-bottom: 6px;">${h}</li>`).join('');
  const tagsHtml = project.tags.map(t => `<span class="tag tag-ghost">${t}</span>`).join('');
  const hasPublicUrl = project.liveUrl && /^https:\/\//i.test(project.liveUrl);
  const liveLabel = project.liveUrlLabel || 'Kunjungi Situs Resmi';
  const cleanUrl = hasPublicUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  const waDiscussText = `Halo Muhammad Faiz Rabbani, saya baru meninjau studi kasus "${project.title}" di portofolio Anda dan tertarik mendiskusikan kebutuhan sistem serupa atau peluang bergabung di tim kami.`;
  const waDiscussUrl = `https://wa.me/6285882689121?text=${encodeURIComponent(waDiscussText)}`;
  const liveActionHtml = `
    <div class="modal-footer-actions">
      <a href="${waDiscussUrl}" target="_blank" rel="noopener noreferrer" class="btn ${hasPublicUrl ? 'btn-secondary' : 'btn-primary'}">
        Diskusikan Kebutuhan Serupa ↗
      </a>
      ${hasPublicUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${liveLabel} (${cleanUrl}) ↗</a>` : ''}
    </div>
  `;

  const hasVideos = Array.isArray(project.videos) && project.videos.length > 0;
  const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
  let mediaHtml = `
    <div style="margin-bottom: var(--space-6);">
      <img src="${project.image}" alt="${project.title}" style="width: 100%; max-height: 390px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border);">
    </div>
  `;

  if (hasVideos) {
    const first = project.videos[0];
    const tabsHtml = project.videos.map((v, idx) => `
      <button type="button" class="modal-video-tab${idx === 0 ? ' active' : ''}" data-video-index="${idx}">
        <img src="${v.poster}" alt="${v.title}" class="modal-video-thumb">
        <span class="modal-video-tab-text">
          <strong>0${idx + 1} · ${v.title}</strong>
          <small>${v.meta}</small>
        </span>
      </button>
    `).join('');

    mediaHtml = `
      <div class="modal-video-showcase" style="margin-bottom: var(--space-6);">
        <div class="modal-video-stage">
          <video id="modalVideoPlayer" class="modal-video-player ${first.orientation === 'portrait' ? 'is-portrait' : 'is-landscape'}" controls playsinline preload="metadata" poster="${first.poster}">
            <source src="${first.src}" type="video/mp4">
            Browser Anda tidak mendukung pemutar video HTML5.
          </video>
        </div>
        <div class="modal-video-caption">
          <strong id="modalVideoTitle">${first.title}</strong>
          <span id="modalVideoMeta">${first.meta}</span>
        </div>
        <div class="modal-video-tabs" role="tablist" aria-label="Pilih Cuplikan Video">
          ${tabsHtml}
        </div>
      </div>
    `;
  } else if (hasGallery) {
    const first = project.gallery[0];
    const thumbsHtml = project.gallery.map((item, idx) => `
      <button type="button" class="modal-gallery-thumb-btn${idx === 0 ? ' active' : ''}" data-gallery-index="${idx}">
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <span>0${idx + 1} · ${item.title}</span>
      </button>
    `).join('');

    mediaHtml = `
      <div class="modal-gallery-showcase" style="margin-bottom: var(--space-6);">
        <div class="modal-gallery-stage">
          <img id="modalGalleryImage" src="${first.src}" alt="${first.title}" class="modal-gallery-img">
          <a id="modalGalleryFullLink" href="${first.src}" target="_blank" rel="noopener noreferrer" class="modal-gallery-zoom-btn">
            Buka Resolusi Penuh ↗
          </a>
        </div>
        <div class="modal-video-caption">
          <strong id="modalGalleryTitle">${first.title}</strong>
          <span id="modalGalleryMeta">${first.meta}</span>
        </div>
        <div class="modal-gallery-audit-bar">
          <span class="audit-pass-badge">✓ AUDIT QC PASS</span>
          <span id="modalGalleryAuditNote">${first.auditNote}</span>
        </div>
        <div class="modal-gallery-thumbs" role="tablist" aria-label="Pilih Sampel Flyer">
          ${thumbsHtml}
        </div>
      </div>
    `;
  }

  body.innerHTML = `
    ${mediaHtml}
    <div style="margin-bottom: var(--space-5);">
      <h4 style="font-size: 0.95rem; color: var(--text-heading); font-family: var(--font-sans); font-weight: 600; margin-bottom: 6px;">Konteks &amp; Ringkasan Sistem</h4>
      <p style="color: var(--text-muted); font-size: 0.925rem; line-height: 1.7;">${project.summary}</p>
    </div>
    <div style="margin-bottom: var(--space-5);">
      <h4 style="font-size: 0.95rem; color: var(--text-heading); font-family: var(--font-sans); font-weight: 600; margin-bottom: 8px;">Implementasi &amp; Dampak Teknis</h4>
      <ul style="padding-left: 18px; color: var(--text-muted); font-size: 0.925rem; line-height: 1.68;">
        ${highlightsHtml}
      </ul>
    </div>
    <div style="margin-bottom: var(--space-5); background: var(--surface-raised); padding: 14px 16px; border-radius: var(--radius-xs); border: 1px solid var(--border);">
      <h4 style="font-size: 0.72rem; color: var(--accent); margin-bottom: 4px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.06em;">Alur Arsitektur</h4>
      <p style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-heading); line-height: 1.6; margin-bottom: 0;">${project.architecture}</p>
    </div>
    <div>
      <h4 style="font-size: 0.72rem; color: var(--text-dim); margin-bottom: 8px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.06em;">Tumpukan Teknologi</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        ${tagsHtml}
      </div>
    </div>
    ${liveActionHtml}
  `;

  if (hasVideos) {
    const player = document.getElementById('modalVideoPlayer');
    const captionTitle = document.getElementById('modalVideoTitle');
    const captionMeta = document.getElementById('modalVideoMeta');
    const tabButtons = body.querySelectorAll('.modal-video-tab');

    tabButtons.forEach(tab => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.getAttribute('data-video-index'));
        const selected = project.videos[idx];
        if (!selected || !player) return;

        tabButtons.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        player.pause();
        player.classList.toggle('is-portrait', selected.orientation === 'portrait');
        player.classList.toggle('is-landscape', selected.orientation !== 'portrait');
        player.setAttribute('poster', selected.poster);
        player.innerHTML = `<source src="${selected.src}" type="video/mp4">`;
        player.load();
        player.play().catch(() => {});

        if (captionTitle) captionTitle.textContent = selected.title;
        if (captionMeta) captionMeta.textContent = selected.meta;
      });
    });
  }

  if (hasGallery) {
    const imgEl = document.getElementById('modalGalleryImage');
    const fullLinkEl = document.getElementById('modalGalleryFullLink');
    const titleEl = document.getElementById('modalGalleryTitle');
    const metaEl = document.getElementById('modalGalleryMeta');
    const auditEl = document.getElementById('modalGalleryAuditNote');
    const thumbBtns = body.querySelectorAll('.modal-gallery-thumb-btn');

    thumbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-gallery-index'));
        const selected = project.gallery[idx];
        if (!selected || !imgEl) return;

        thumbBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        imgEl.setAttribute('src', selected.src);
        imgEl.setAttribute('alt', selected.title);
        if (fullLinkEl) fullLinkEl.setAttribute('href', selected.src);
        if (titleEl) titleEl.textContent = selected.title;
        if (metaEl) metaEl.textContent = selected.meta;
        if (auditEl) auditEl.textContent = selected.auditNote;
      });
    });
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* --------------------------------------------------------------------------
   Copy Actions & Toast Feedback
   -------------------------------------------------------------------------- */
function initCopyActions() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');

  if (!copyBtn || !toast) return;

  copyBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = 'faizrabbani179@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast('Alamat email disalin ke papan klip.');
    }).catch(() => {
      showToast('Gagal menyalin email.');
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/* --------------------------------------------------------------------------
   Interactive Contact Form (Dispatches to WhatsApp)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const messageInput = document.getElementById('senderMessage');
  const intentChips = form.querySelectorAll('.intent-chip');

  intentChips.forEach(chip => {
    chip.addEventListener('click', () => {
      intentChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      if (messageInput) {
        messageInput.value = chip.getAttribute('data-intent') || '';
        messageInput.focus();
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const company = document.getElementById('senderCompany').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    if (!name || !message) {
      alert('Mohon lengkapi nama dan pesan Anda.');
      return;
    }

    const phone = '6285882689121';
    let waText = `Halo Muhammad Faiz Rabbani,\n\nSaya ${name}`;
    if (company) waText += ` dari ${company}`;
    waText += `.\n\n${message}`;

    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');
  });
}
