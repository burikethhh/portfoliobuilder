let currentEscListener = null;

export function showToast(message, type = 'info', durationMs = 3400) {
  const stack = document.getElementById('toastStack');
  if (!stack) return;

  const icon =
    type === 'success'
      ? 'fa-check-circle'
      : type === 'error'
        ? 'fa-exclamation-circle'
        : 'fa-info-circle';

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;

  const i = document.createElement('i');
  i.className = `fas ${icon}`;
  i.setAttribute('aria-hidden', 'true');

  const span = document.createElement('span');
  span.textContent = message;

  toast.appendChild(i);
  toast.appendChild(span);
  stack.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, durationMs);
}

export function closeStudioModal() {
  const backdrop = document.getElementById('studioModalBackdrop');
  const body = document.getElementById('studioModalBody');
  const footer = document.getElementById('studioModalFooter');
  if (!backdrop) return;
  backdrop.hidden = true;
  if (body) body.innerHTML = '';
  if (footer) footer.innerHTML = '';
  if (currentEscListener) {
    document.removeEventListener('keydown', currentEscListener);
    currentEscListener = null;
  }
}

export function openStudioModal({ title, renderBody, buttons = [], onClose = null }) {
  const backdrop = document.getElementById('studioModalBackdrop');
  const titleEl = document.getElementById('studioModalTitle');
  const bodyEl = document.getElementById('studioModalBody');
  const footerEl = document.getElementById('studioModalFooter');
  const closeBtn = document.getElementById('studioModalClose');

  if (!backdrop || !titleEl || !bodyEl || !footerEl) return;

  closeStudioModal();
  titleEl.textContent = title || 'Studio Modal';

  if (typeof renderBody === 'function') {
    renderBody(bodyEl);
  } else if (typeof renderBody === 'string') {
    bodyEl.innerHTML = renderBody;
  }

  footerEl.innerHTML = '';
  for (const btnCfg of buttons) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = btnCfg.className || 'btn-ghost';
    btn.textContent = btnCfg.label;
    btn.addEventListener('click', async () => {
      if (btnCfg.onClick) {
        await btnCfg.onClick({ bodyEl, close: closeStudioModal });
      } else {
        closeStudioModal();
      }
    });
    footerEl.appendChild(btn);
  }

  const handleClose = () => {
    closeStudioModal();
    if (onClose) onClose();
  };

  if (closeBtn) {
    closeBtn.onclick = handleClose;
  }

  backdrop.onclick = (e) => {
    if (e.target === backdrop) handleClose();
  };

  currentEscListener = (e) => {
    if (e.key === 'Escape') handleClose();
  };
  document.addEventListener('keydown', currentEscListener);

  backdrop.hidden = false;
}

export function confirmModal({ title, message, confirmLabel = 'Confirm', danger = false }) {
  return new Promise((resolve) => {
    let settled = false;
    const settle = (val) => {
      if (settled) return;
      settled = true;
      closeStudioModal();
      resolve(val);
    };

    openStudioModal({
      title,
      renderBody: (bodyEl) => {
        const p = document.createElement('p');
        p.style.color = '#cbd5e1';
        p.style.lineHeight = '1.65';
        p.style.whiteSpace = 'pre-line';
        p.textContent = message;
        bodyEl.appendChild(p);
      },
      buttons: [
        {
          label: 'Cancel',
          className: 'btn-ghost',
          onClick: () => settle(false)
        },
        {
          label: confirmLabel,
          className: danger ? 'btn-danger-outline' : 'btn-primary',
          onClick: () => settle(true)
        }
      ],
      onClose: () => {
        if (!settled) {
          settled = true;
          resolve(false);
        }
      }
    });
  });
}
