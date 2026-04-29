// DeUS ATS — Click interactions for all mockup pages
// Wires every button to its corresponding modal/state screen

document.addEventListener('DOMContentLoaded', function () {

  var page = location.pathname.split('/').pop() || 'index.html';

  // ─── Header: Bell → Notifications, Avatar → Profile menu ───────────────
  document.querySelectorAll('.icon-btn').forEach(function (btn) {
    if (btn.querySelector('path[d*="M18 8A6"]') || btn.querySelector('path[d*="M13.73"]')) {
      btn.style.cursor = 'pointer';
      btn.onclick = function (e) { e.stopPropagation(); location.href = 'dropdown-01-notifications.html'; };
    }
  });
  document.querySelectorAll('.avatar-lg, .avatar.avatar-lg').forEach(function (a) {
    a.style.cursor = 'pointer';
    a.onclick = function (e) { e.stopPropagation(); location.href = 'dropdown-02-profile-menu.html'; };
  });

  // ─── Header user role chip ───────────────────────────────────────────────
  document.querySelectorAll('.header .header-actions').forEach(function (actions) {
    var avatar = actions.querySelector('.avatar-lg, .avatar');
    if (!avatar || avatar.closest('.header-user')) return;

    var userGroup = document.createElement('div');
    userGroup.className = 'header-user';
    userGroup.onclick = function (e) { e.stopPropagation(); location.href = 'dropdown-02-profile-menu.html'; };

    var roleStack = document.createElement('div');
    roleStack.className = 'header-role-stack';

    var roleLabel = document.createElement('div');
    roleLabel.className = 'header-role-label';
    roleLabel.textContent = 'Role';

    var roleValue = document.createElement('div');
    roleValue.className = 'header-role-value';
    roleValue.textContent = actions.dataset.role || 'Admin';

    var divider = document.createElement('div');
    divider.className = 'header-user-divider';

    roleStack.appendChild(roleLabel);
    roleStack.appendChild(roleValue);
    userGroup.appendChild(roleStack);
    userGroup.appendChild(divider);

    actions.insertBefore(userGroup, avatar);
    userGroup.appendChild(avatar);
  });

  // ─── 05-jd-management ───────────────────────────────────────────────────
  if (page === '05-jd-management.html') {
    document.querySelectorAll('tbody tr').forEach(function (row) {
      // Make the whole row clickable
      row.style.cursor = 'pointer';
      row.onclick = function () { location.href = '15-jd-detail.html'; };
      // Wire action buttons and stop propagation so they don't also trigger row click
      row.querySelectorAll('.btn').forEach(function (btn) {
        if (btn.innerHTML.includes('1 12s4-8') || btn.innerHTML.includes('r="3"')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = '15-jd-detail.html'; };
        } else if (btn.innerHTML.includes('18.5 2.5') || btn.innerHTML.includes('11 4H4')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = 'modal-01-create-jd.html'; };
        } else if (btn.classList.contains('btn-danger')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = 'modal-15-delete-confirm.html'; };
        } else if (btn.textContent.includes('Publish')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = 'modal-01-create-jd.html'; };
        }
        // Stop propagation for checkbox too
        var cb = row.querySelector('input[type="checkbox"]');
        if (cb) cb.onclick = function (e) { e.stopPropagation(); };
      });
    });
  }

  // ─── 06-candidate-list ──────────────────────────────────────────────────
  if (page === '06-candidate-list.html') {
    document.querySelectorAll('.btn-primary').forEach(function (btn) {
      if (btn.textContent.includes('Upload Resume')) {
        btn.onclick = function () { location.href = 'modal-03-upload-cv.html'; };
      }
    });
    document.querySelectorAll('.header-actions .icon-btn').forEach(function (btn) {
      btn.onclick = function () { location.href = 'dropdown-01-notifications.html'; };
    });
    document.querySelectorAll('.header-actions .avatar-lg').forEach(function (a) {
      a.onclick = function () { location.href = 'dropdown-02-profile-menu.html'; };
    });
    // Make whole row clickable; action buttons stop propagation
    document.querySelectorAll('tbody tr').forEach(function (row) {
      row.style.cursor = 'pointer';
      row.onclick = function () { location.href = '16-candidate-detail.html'; };
      var cb = row.querySelector('input[type="checkbox"]');
      if (cb) cb.onclick = function (e) { e.stopPropagation(); };
      var btns = row.querySelectorAll('.btn');
      btns.forEach(function (btn) {
        var svgPaths = btn.innerHTML;
        if (svgPaths.includes('1 12s4-8') || svgPaths.includes('circle cx="12" cy="12" r="3"')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = '16-candidate-detail.html'; };
        } else if (svgPaths.includes('18.5 2.5') || svgPaths.includes('pencil') || svgPaths.includes('11 4H4')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = 'modal-05-edit-candidate.html'; };
        } else if (btn.classList.contains('btn-danger')) {
          btn.onclick = function (e) { e.stopPropagation(); location.href = 'modal-15-delete-confirm.html'; };
        }
      });
    });
  }

  // ─── 07-templates ───────────────────────────────────────────────────────
  if (page === '07-templates.html') {
    document.querySelectorAll('.btn-ghost').forEach(function (btn) {
      if (btn.textContent.includes('Preview')) {
        btn.onclick = function () { location.href = 'modal-17-template-preview.html'; };
      }
    });
  }

  // ─── 08-template-list ───────────────────────────────────────────────────
  if (page === '08-template-list.html') {
    document.querySelectorAll('tbody tr').forEach(function (row) {
      row.querySelectorAll('.btn').forEach(function (btn) {
        if (btn.textContent.includes('Preview')) {
          btn.onclick = function () { location.href = 'modal-17-template-preview.html'; };
        }
        if (btn.classList.contains('btn-danger')) {
          btn.onclick = function () { location.href = 'modal-15-delete-confirm.html'; };
        }
      });
    });
  }

  // ─── 09-customers ───────────────────────────────────────────────────────
  if (page === '09-customers.html') {
    document.querySelectorAll('.btn-primary, .btn').forEach(function (btn) {
      if (btn.textContent.includes('Add Company')) {
        btn.onclick = function () { location.href = 'modal-06-add-company.html'; };
      }
      if (btn.textContent.includes('Manage Company')) {
        btn.onclick = function () { location.href = 'modal-18-manage-company.html'; };
      }
      if (btn.textContent.includes('Add Office')) {
        btn.onclick = function () { location.href = 'modal-07-add-office.html'; };
      }
      if (btn.textContent.includes('Add Contact')) {
        btn.onclick = function () { location.href = 'modal-08-add-contact.html'; };
      }
    });
  }

  // ─── 10-partners ────────────────────────────────────────────────────────
  if (page === '10-partners.html') {
    document.querySelectorAll('.btn-primary, .btn').forEach(function (btn) {
      if (btn.textContent.includes('Add Partner')) {
        btn.onclick = function () { location.href = 'modal-09-add-partner.html'; };
      }
      if (btn.textContent.includes('Manage Partner')) {
        btn.onclick = function () { location.href = 'modal-19-manage-partner.html'; };
      }
    });
    document.querySelectorAll('tbody tr').forEach(function (row) {
      row.querySelectorAll('.btn').forEach(function (btn) {
        if (btn.classList.contains('btn-danger')) {
          btn.onclick = function () { location.href = 'modal-15-delete-confirm.html'; };
        }
      });
    });
  }

  // ─── 18/19 manage modals ───────────────────────────────────────────────
  if (page === 'modal-18-manage-company.html') {
    document.querySelectorAll('.btn, button').forEach(function (btn) {
      var t = btn.textContent.trim();
      if (t.includes('Save Changes')) {
        btn.onclick = function () { location.href = '09-customers.html'; };
      }
      if (t.includes('Archive Company')) {
        btn.onclick = function () { location.href = 'modal-15-delete-confirm.html'; };
      }
    });
  }

  if (page === 'modal-19-manage-partner.html') {
    document.querySelectorAll('.btn, button').forEach(function (btn) {
      var t = btn.textContent.trim();
      if (t.includes('Save Changes')) {
        btn.onclick = function () { location.href = '10-partners.html'; };
      }
      if (t.includes('Archive Partner')) {
        btn.onclick = function () { location.href = 'modal-15-delete-confirm.html'; };
      }
    });
  }

  // ─── 11-trackers ────────────────────────────────────────────────────────
  if (page === '11-trackers.html') {
    document.querySelectorAll('.tab').forEach(function (tab) {
      if (tab.textContent.includes('Profile Tracking')) {
        tab.style.cursor = 'pointer';
        tab.onclick = function () { location.href = 'trackers-profile-tab.html'; };
      }
    });
  }

  // ─── 14-user-management ─────────────────────────────────────────────────
  if (page === '14-user-management.html') {
    document.querySelectorAll('.btn-primary').forEach(function (btn) {
      if (btn.textContent.includes('Add Team Member')) {
        btn.onclick = function () { location.href = 'modal-10-invite-user.html'; };
      }
    });
    document.querySelectorAll('tbody tr').forEach(function (row) {
      row.querySelectorAll('.btn').forEach(function (btn) {
        if (btn.textContent.includes('Edit Role') || btn.textContent.includes('Edit')) {
          btn.onclick = function () { location.href = 'modal-11-edit-role.html'; };
        }
        if (btn.classList.contains('btn-danger') || btn.textContent.includes('Deactivate') || btn.textContent.includes('Delete')) {
          btn.onclick = function () { location.href = 'modal-15-delete-confirm.html'; };
        }
      });
    });
  }

  // ─── 16-candidate-detail ────────────────────────────────────────────────
  if (page === '16-candidate-detail.html') {
    document.querySelectorAll('.btn, button').forEach(function (btn) {
      var t = btn.textContent.trim();
      if (t.includes('Download Resume')) {
        btn.onclick = function () { /* trigger download */ };
      }
    });
  }

  // ─── 15-jd-detail ───────────────────────────────────────────────────────
  if (page === '15-jd-detail.html') {
    document.querySelectorAll('.btn, button').forEach(function (btn) {
      var t = btn.textContent.trim();
      if (t.includes('Upload CV') || t.includes('Upload Resume')) {
        btn.onclick = function () { location.href = 'modal-03-upload-cv.html'; };
      }
      if (t.includes('Close JD') || t.includes('Close Job')) {
        btn.onclick = function () { location.href = 'modal-16-close-jd-confirm.html'; };
      }
      if (t.includes('Delete') && !btn.classList.contains('nav-item')) {
        btn.onclick = function () { location.href = 'modal-15-delete-confirm.html'; };
      }
      if (t.includes('Map Partner') || t.includes('Map JD') || t.includes('+ Map')) {
        btn.onclick = function () { location.href = 'modal-14-map-partners.html'; };
      }
    });
    // Candidate row view buttons
    document.querySelectorAll('tbody tr').forEach(function (row) {
      row.querySelectorAll('.btn').forEach(function (btn) {
        if (btn.innerHTML.includes('1 12s4-8') || btn.innerHTML.includes('r="3"')) {
          btn.onclick = function () { location.href = 'modal-04-candidate-detail.html'; };
        }
      });
    });
  }

  // ─── 04-dashboard ───────────────────────────────────────────────────────
  if (page === '04-dashboard.html') {
    document.querySelectorAll('.btn-primary').forEach(function (btn) {
      if (btn.textContent.includes('Create JD') || btn.textContent.includes('New Job Description')) {
        btn.onclick = function () { location.href = 'modal-01-create-jd.html'; };
      }
      if (btn.textContent.includes('Upload Resume') || btn.textContent.includes('Upload CV')) {
        btn.onclick = function () { location.href = 'modal-03-upload-cv.html'; };
      }
    });
  }

  // ─── Modal back-buttons (Cancel → go back) ──────────────────────────────
  var isModal = page.startsWith('modal-') || page.startsWith('dropdown-') ||
                page.startsWith('empty-') || page.startsWith('trackers-') ||
                page === 'login-error.html' || page === 'toast-notifications.html';

  if (isModal) {
    document.querySelectorAll('.btn-ghost, .btn').forEach(function (btn) {
      var t = btn.textContent.trim();
      if (t === 'Cancel' || t === 'Close Preview' || t === 'Close') {
        btn.onclick = function () { history.back(); };
      }
    });
  }

  // ─── Theme Switcher ─────────────────────────────────────────────────────────
  (function () {
    var THEMES = [
      { id: 'slate',  label: 'Slate Pro',  swatch: '#0F172A', accent: '#8B5CF6' },
      { id: 'onyx',   label: 'Onyx',       swatch: '#18181B', accent: '#A855F7' },
      { id: 'sage',   label: 'Sage',       swatch: '#052E16', accent: '#16A34A' },
      { id: 'azure',  label: 'Azure',      swatch: '#0B1A36', accent: '#0284C7' },
      { id: 'copper', label: 'Copper',     swatch: '#1C1917', accent: '#D97706' },
    ];

    // Inject _themes.css if not already loaded
    if (!document.querySelector('link[href*="_themes.css"]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '_themes.css';
      document.head.appendChild(link);
    }

    // Apply persisted theme on load
    var saved = localStorage.getItem('deus-theme') || 'slate';
    applyTheme(saved);

    // Build the floating switcher widget
    var widget = document.createElement('div');
    widget.id = 'theme-switcher';
    widget.style.cssText = [
      'position:fixed', 'bottom:24px', 'right:24px', 'z-index:9999',
      'display:flex', 'flex-direction:column', 'align-items:flex-end', 'gap:8px'
    ].join(';');

    // Toggle button
    var toggle = document.createElement('button');
    toggle.title = 'Switch theme';
    toggle.style.cssText = [
      'width:40px', 'height:40px', 'border-radius:50%',
      'border:2px solid rgba(255,255,255,0.2)',
      'background:#1B2B4B', 'cursor:pointer',
      'display:flex', 'align-items:center', 'justify-content:center',
      'box-shadow:0 4px 16px rgba(0,0,0,0.25)',
      'transition:transform 0.2s'
    ].join(';');
    toggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

    // Palette tray (hidden by default)
    var tray = document.createElement('div');
    tray.style.cssText = [
      'display:none', 'flex-direction:column', 'gap:6px',
      'background:#1C2340', 'border-radius:12px',
      'padding:10px', 'box-shadow:0 8px 32px rgba(0,0,0,0.3)',
      'border:1px solid rgba(255,255,255,0.1)'
    ].join(';');

    THEMES.forEach(function (t) {
      var row = document.createElement('button');
      row.dataset.themeId = t.id;
      row.title = t.label;
      row.style.cssText = [
        'display:flex', 'align-items:center', 'gap:8px',
        'padding:6px 10px', 'border:none', 'border-radius:8px',
        'background:transparent', 'cursor:pointer', 'width:100%',
        'transition:background 0.12s'
      ].join(';');
      row.onmouseenter = function () { this.style.background = 'rgba(255,255,255,0.08)'; };
      row.onmouseleave = function () { this.style.background = 'transparent'; };

      var dot = document.createElement('span');
      dot.style.cssText = [
        'width:20px', 'height:20px', 'border-radius:50%', 'flex-shrink:0',
        'background:' + t.swatch,
        'border:2px solid ' + t.accent,
        'box-shadow:0 0 0 1px rgba(255,255,255,0.15)'
      ].join(';');

      var label = document.createElement('span');
      label.textContent = t.label;
      label.style.cssText = 'color:#fff;font-size:12px;font-weight:500;white-space:nowrap;font-family:Inter,sans-serif;';

      var check = document.createElement('span');
      check.dataset.check = t.id;
      check.style.cssText = 'margin-left:auto;color:#10B981;font-size:14px;display:none;';
      check.textContent = '✓';

      row.appendChild(dot);
      row.appendChild(label);
      row.appendChild(check);

      row.onclick = function () {
        applyTheme(t.id);
        localStorage.setItem('deus-theme', t.id);
        updateChecks(t.id);
      };

      tray.appendChild(row);
    });

    var trayVisible = false;
    toggle.onclick = function () {
      trayVisible = !trayVisible;
      tray.style.display = trayVisible ? 'flex' : 'none';
      toggle.style.transform = trayVisible ? 'rotate(30deg)' : 'rotate(0deg)';
    };

    widget.appendChild(tray);
    widget.appendChild(toggle);
    document.body.appendChild(widget);

    updateChecks(saved);

    function applyTheme(id) {
      var html = document.documentElement;
      // 'slate' is the default :root, remove attribute for clean cascade
      if (id === 'slate') {
        html.removeAttribute('data-theme');
      } else {
        html.setAttribute('data-theme', id);
      }
      // Update toggle button bg to match sidebar swatch
      var t = THEMES.find(function (x) { return x.id === id; });
      if (t && toggle) toggle.style.background = t.swatch;
    }

    function updateChecks(activeId) {
      THEMES.forEach(function (t) {
        var el = tray.querySelector('[data-check="' + t.id + '"]');
        if (el) el.style.display = t.id === activeId ? 'inline' : 'none';
      });
    }
  }());

  // ─── Partner Onboarding flow ─────────────────────────────────────────────
  if (page === 'partner-onboarding-start.html') {
    document.querySelector('.btn-primary') && (document.querySelector('.btn-primary').onclick = function () {
      location.href = 'partner-onboarding-otp.html';
    });
  }

  if (page === 'partner-onboarding-otp.html') {
    document.querySelector('.btn-continue') && (document.querySelector('.btn-continue').onclick = function () {
      location.href = 'partner-onboarding-step1.html';
    });
    document.querySelector('.btn-back') && (document.querySelector('.btn-back').onclick = function () {
      location.href = 'partner-onboarding-start.html';
    });
  }

  if (page === 'partner-onboarding-step1.html') {
    document.querySelector('.btn-continue') && (document.querySelector('.btn-continue').onclick = function () {
      location.href = 'partner-onboarding-step2.html';
    });
    document.querySelector('.btn-save-exit') && (document.querySelector('.btn-save-exit').onclick = function () {
      location.href = 'partner-onboarding-start.html';
    });
  }

  if (page === 'partner-onboarding-step2.html') {
    document.querySelector('.btn-continue') && (document.querySelector('.btn-continue').onclick = function () {
      location.href = 'partner-onboarding-step3.html';
    });
    document.querySelector('.btn-back') && (document.querySelector('.btn-back').onclick = function () {
      location.href = 'partner-onboarding-step1.html';
    });
    document.querySelector('.btn-save-exit') && (document.querySelector('.btn-save-exit').onclick = function () {
      location.href = 'partner-onboarding-start.html';
    });
  }

  if (page === 'partner-onboarding-step3.html') {
    document.querySelector('.btn-continue') && (document.querySelector('.btn-continue').onclick = function () {
      location.href = 'partner-onboarding-step4.html';
    });
    document.querySelector('.btn-back') && (document.querySelector('.btn-back').onclick = function () {
      location.href = 'partner-onboarding-step2.html';
    });
    document.querySelector('.btn-save-exit') && (document.querySelector('.btn-save-exit').onclick = function () {
      location.href = 'partner-onboarding-start.html';
    });
    document.querySelectorAll('.domain-chip').forEach(function (chip) {
      chip.addEventListener('click', function () { chip.classList.toggle('selected'); });
    });
  }

  if (page === 'partner-onboarding-step4.html') {
    document.querySelector('.btn-submit') && (document.querySelector('.btn-submit').onclick = function () {
      location.href = 'partner-onboarding-complete.html';
    });
    document.querySelector('.btn-back') && (document.querySelector('.btn-back').onclick = function () {
      location.href = 'partner-onboarding-step3.html';
    });
    document.querySelector('.btn-save-exit') && (document.querySelector('.btn-save-exit').onclick = function () {
      location.href = 'partner-onboarding-start.html';
    });
  }

  if (page === 'partner-onboarding-complete.html') {
    document.querySelector('.btn-dashboard') && (document.querySelector('.btn-dashboard').onclick = function () {
      location.href = '04-dashboard.html';
    });
  }

});
